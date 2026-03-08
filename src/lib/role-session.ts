export type UserRole = "citizen" | "student";

const ROLE_KEY = "govguide_role";

export function getClientRole(): UserRole | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(ROLE_KEY);
  return raw === "citizen" || raw === "student" ? raw : null;
}

export function setClientRole(role: UserRole) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(ROLE_KEY, role);
}

