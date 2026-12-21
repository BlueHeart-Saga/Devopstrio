import type { AdminRole } from "@/lib/admin/permissions";

/**
 * The single administrator account allowed into /admin.
 *
 * Credentials live in server-only environment variables, never in the code:
 *   ADMIN_EMAIL          - the login email (default below)
 *   ADMIN_PASSWORD_HASH  - Argon2id hash of the password, either raw ("$argon2id$...")
 *                          or base64-encoded (needed in .env files, where "$" is expanded)
 *   ADMIN_SESSION_VERSION - optional; bump it to sign everyone out
 * Generate a new hash with: node scripts/hash-admin-password.mjs
 */
export const DEFAULT_ADMIN_EMAIL = "admin@devopstrioglobal.com";

export const ADMIN_ACCOUNT = {
  id: "devopstrio-admin",
  username: "admin",
  name: "Devopstrio Administrator",
  role: "SUPER_ADMIN" as AdminRole,
};

export function getAdminEmail(): string {
  return (process.env.ADMIN_EMAIL || DEFAULT_ADMIN_EMAIL).trim().toLowerCase();
}

export function getAdminPasswordHash(): string | null {
  const raw = process.env.ADMIN_PASSWORD_HASH?.trim();
  if (!raw) return null;
  if (raw.startsWith("$argon2")) return raw;
  try {
    const decoded = Buffer.from(raw, "base64").toString("utf8");
    return decoded.startsWith("$argon2") ? decoded : null;
  } catch {
    return null;
  }
}

export function getAdminSessionVersion(): number {
  const v = Number(process.env.ADMIN_SESSION_VERSION);
  return Number.isInteger(v) && v > 0 ? v : 1;
}
