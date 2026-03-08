import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { User } from "@/models/User";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  await connectDB();
  const user = await User.findOne({ email: session.user.email }).lean();
  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  return NextResponse.json({
    email: user.email,
    role: user.role,
    name: user.name,
    studentProfile: user.studentProfile ?? null,
    citizenProfile: user.citizenProfile ?? null,
  });
}

export async function PUT(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const body = await req.json();

  const update: Record<string, unknown> = {};

  if (body.role === "student" && body.studentProfile) {
    update.studentProfile = body.studentProfile;
  }

  if (body.role === "citizen" && body.citizenProfile) {
    update.citizenProfile = body.citizenProfile;
  }

  if (!Object.keys(update).length) {
    return NextResponse.json({ error: "No valid profile data provided" }, { status: 400 });
  }

  await connectDB();

  const user = await User.findOneAndUpdate(
    { email: session.user.email },
    update,
    { new: true }
  ).lean();

  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  return NextResponse.json({
    email: user.email,
    role: user.role,
    studentProfile: user.studentProfile ?? null,
    citizenProfile: user.citizenProfile ?? null,
  });
}

