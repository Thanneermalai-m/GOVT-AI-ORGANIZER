import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export default async function DashboardIndexPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/login?callbackUrl=/dashboard");
  }

  const role = (session.user as any).role;
  if (role === "citizen") {
    redirect("/dashboard/citizen");
  }
  if (role === "student") {
    redirect("/dashboard/student");
  }

  redirect("/dashboard/student");
}
