import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Bookmark } from "@/models/Bookmark";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ bookmarks: [] });
  }

  await connectDB();
  const docs = await Bookmark.find({ userEmail: session.user.email }).lean();
  return NextResponse.json({
    bookmarks: docs.map((b) => ({
      schemeId: b.schemeId,
      savedAt: b.savedAt,
    })),
  });
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const { schemeId } = await req.json();
  if (!schemeId || typeof schemeId !== "string") {
    return NextResponse.json({ error: "Invalid scheme id" }, { status: 400 });
  }

  await connectDB();
  await Bookmark.updateOne(
    { userEmail: session.user.email, schemeId },
    { $setOnInsert: { savedAt: new Date() } },
    { upsert: true }
  );

  return NextResponse.json({ ok: true });
}

export async function DELETE(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const schemeId = searchParams.get("schemeId");
  if (!schemeId) {
    return NextResponse.json({ error: "Missing scheme id" }, { status: 400 });
  }

  await connectDB();
  await Bookmark.deleteOne({ userEmail: session.user.email, schemeId });

  return NextResponse.json({ ok: true });
}

