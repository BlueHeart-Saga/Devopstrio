import { auth } from "@/auth";
import { canAccess, type AdminRole, type Resource } from "@/lib/admin/permissions";
import { recordAuditLog } from "@/lib/admin/audit-log";
import { ADMIN_ACCOUNT, getAdminEmail, getAdminSessionVersion } from "@/lib/admin/admin-account";

export class AdminAuthError extends Error {
  constructor(
    public status: 401 | 403,
    message: string
  ) {
    super(message);
    this.name = "AdminAuthError";
  }
}

export interface AuthenticatedAdmin {
  id: string;
  username: string;
  role: AdminRole;
  email: string;
  name?: string;
}

/**
 * Validate that the request origin matches the host (CSRF protection)
 */
export function validateSameOrigin(req?: Request): boolean {
  if (!req) return true;
  const method = req.method ? req.method.toUpperCase() : "GET";
  if (["GET", "HEAD", "OPTIONS"].includes(method)) return true;

  const origin = req.headers.get("origin");
  const host = req.headers.get("host");

  if (!origin) {
    // If no origin, check referer
    const referer = req.headers.get("referer");
    if (!referer) return true; // Standard same-origin curl or internal call
    try {
      const refererHost = new URL(referer).host;
      if (host && refererHost !== host) {
        return false;
      }
    } catch {
      return false;
    }
    return true;
  }

  try {
    const originHost = new URL(origin).host;
    if (host && originHost !== host) {
      return false;
    }
  } catch {
    return false;
  }

  return true;
}

/**
 * Require a signed-in administrator session (the single account in admin-account.ts).
 * Validates sessionVersion for revocation and checks RBAC access.
 */
export async function requireAdmin(resource?: Resource, req?: Request): Promise<AuthenticatedAdmin> {
  // 1. CSRF Same-Origin Check on Mutating Requests
  if (req && !validateSameOrigin(req)) {
    await recordAuditLog({
      action: "security.csrf_blocked",
      resource: resource || "unknown",
      result: "denied",
      details: {
        origin: req.headers.get("origin") || undefined,
        method: req.method,
      },
    });
    throw new AdminAuthError(403, "Forbidden: Cross-site request rejected (CSRF check failed).");
  }

  // 2. Auth.js session validation. No session means no access.
  let session = null;
  try {
    session = await auth();
  } catch {
    // Treated as signed out below.
  }

  const sessionEmail = session?.user?.email?.toLowerCase() || "";
  if (
    !session?.user?.id ||
    session.user.id !== ADMIN_ACCOUNT.id ||
    sessionEmail !== getAdminEmail()
  ) {
    throw new AdminAuthError(401, "Sign in required.");
  }

  // 3. Session revocation: bump ADMIN_SESSION_VERSION to sign everyone out.
  if ((session.user.sessionVersion || 1) !== getAdminSessionVersion()) {
    throw new AdminAuthError(401, "Session has expired. Please sign in again.");
  }

  const user = {
    _id: ADMIN_ACCOUNT.id,
    username: ADMIN_ACCOUNT.username,
    role: ADMIN_ACCOUNT.role,
    email: sessionEmail,
    name: ADMIN_ACCOUNT.name,
  };

  const role = user.role as AdminRole;

  // 5. RBAC Permission Check
  if (resource && !canAccess(role, resource)) {
    await recordAuditLog({
      actorId: user._id.toString(),
      username: user.username,
      action: "auth.unauthorized_access",
      resource,
      result: "denied",
      details: {
        requiredRoleForResource: resource,
        actualRole: role,
      },
    });
    throw new AdminAuthError(403, `Access denied: Role '${role}' does not have permission to access '${resource}'.`);
  }

  return {
    id: user._id.toString(),
    username: user.username,
    role,
    email: user.email,
    name: user.name,
  };
}
