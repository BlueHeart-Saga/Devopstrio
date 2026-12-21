import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";
import { checkLoginRateLimit, resetLoginRateLimit } from "@/lib/admin/login-rate-limit";
import { recordAuditLog } from "@/lib/admin/audit-log";
import { type AdminRole } from "@/lib/admin/permissions";
import {
  ADMIN_ACCOUNT,
  getAdminEmail,
  getAdminPasswordHash,
  getAdminSessionVersion,
} from "@/lib/admin/admin-account";

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Enter a valid email").max(254),
  password: z.string().min(1, "Password is required").max(200), // never trimmed
});

// No fallback: a secret in the code would let anyone forge an admin session.
// Set AUTH_SECRET in .env locally and in the Azure App Service settings.
const authSecret = process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET;

// Azure App Service runs the app on localhost:8080 behind its proxy, so Auth.js
// would build sign-in links with that internal address. Use the public site URL
// in production unless AUTH_URL is set explicitly.
const publicSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://devopstrio.co.uk";
if (process.env.NODE_ENV === "production" && !process.env.AUTH_URL && !process.env.NEXTAUTH_URL) {
  process.env.AUTH_URL = `${publicSiteUrl.replace(/\/+$/, "")}/api/auth`;
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  secret: authSecret,
  session: {
    strategy: "jwt",
    maxAge: 8 * 60 * 60, // 8 hours
  },
  pages: {
    signIn: "/admin/login",
    error: "/admin/login",
  },
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const { email, password } = parsed.data;

        const rateLimit = await checkLoginRateLimit(email);
        if (!rateLimit.success) {
          await recordAuditLog({
            username: email,
            action: "auth.login_throttled",
            resource: "auth",
            result: "denied",
            details: { reason: "Rate limit exceeded" },
          });
          throw new Error("Too many failed attempts. Please try again in 10 minutes.");
        }

        const passwordHash = getAdminPasswordHash();
        if (!passwordHash) {
          console.error("Admin login is disabled: ADMIN_PASSWORD_HASH is not set or invalid.");
          return null;
        }

        // Always run the hash check, so a wrong email takes as long as a wrong password.
        let isPasswordValid = false;
        try {
          const argon2 = await import("argon2");
          isPasswordValid = await argon2.verify(passwordHash, password);
        } catch (err) {
          console.error("Argon2 verification error:", err);
        }

        const isAdminEmail = email === getAdminEmail();
        if (!isAdminEmail || !isPasswordValid) {
          await recordAuditLog({
            username: email,
            action: isAdminEmail ? "auth.login_invalid_password" : "auth.login_failed",
            resource: "auth",
            result: "failure",
            details: { reason: isAdminEmail ? "Invalid password" : "Unknown account" },
          });
          return null;
        }

        resetLoginRateLimit(email);
        await recordAuditLog({
          actorId: ADMIN_ACCOUNT.id,
          username: email,
          action: "auth.login_success",
          resource: "auth",
          result: "success",
          details: { role: ADMIN_ACCOUNT.role },
        });

        return {
          id: ADMIN_ACCOUNT.id,
          name: ADMIN_ACCOUNT.name,
          email,
          username: ADMIN_ACCOUNT.username,
          role: ADMIN_ACCOUNT.role,
          sessionVersion: getAdminSessionVersion(),
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.adminId = user.id;
        token.role = user.role;
        token.sessionVersion = user.sessionVersion;
        token.username = user.username;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.adminId) {
        session.user.id = token.adminId as string;
        session.user.role = token.role as AdminRole;
        session.user.sessionVersion = (token.sessionVersion as number) || 1;
        session.user.username = (token.username as string) || "";
      }
      return session;
    },
    async redirect({ url, baseUrl }) {
      // Only ever redirect within this site, and never to the internal Azure host.
      const base = baseUrl.includes("localhost:8080") ? new URL(publicSiteUrl).origin : baseUrl;
      if (url.startsWith("/")) return `${base}${url}`;
      try {
        const u = new URL(url);
        if (u.origin === baseUrl || u.origin === base) return `${base}${u.pathname}${u.search}`;
      } catch {
        // fall through
      }
      return `${base}/admin`;
    },
  },
});
