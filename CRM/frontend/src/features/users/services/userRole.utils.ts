import { UserRole } from "@/features/users/types";

export function userRoleToId(role?: string): number {
  const r = String(role || "").toLowerCase();
  if (r.includes("super")) return 1;
  if (r.includes("sub") && r.includes("branch")) return 5;
  if (r.includes("client")) return 4;
  if (r.includes("admin")) return 2;
  return 3;
}

export function mapSqlRoleToUserRole(r?: string, rId?: number): UserRole {
  if (rId === 1) return "Super Admin";
  if (rId === 5) return "Sub-Branch Admin";
  if (rId === 2) return "Admin";
  if (rId === 4) return "Clients";
  if (rId === 3) return "Teams";
  if (!r) return "Teams";
  const lower = r.toLowerCase();
  if (lower.includes("super")) return "Super Admin";
  if (lower.includes("sub") && lower.includes("branch")) return "Sub-Branch Admin";
  if (lower.includes("refer")) return "Referer";
  if (lower.includes("admin")) return "Admin";
  if (lower.includes("client")) return "Clients";
  return "Teams";
}