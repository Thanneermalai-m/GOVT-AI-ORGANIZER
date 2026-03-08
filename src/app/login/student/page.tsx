import { RoleLoginCard } from "@/components/auth/role-login-card";

export default function StudentLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4">
      <RoleLoginCard role="student" />
    </div>
  );
}

