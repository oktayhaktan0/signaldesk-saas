import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { feedbackSchema } from "@/lib/feedback";

export async function GET() {
  const items = await db.feedback.findMany({ orderBy: [{ priority: "desc" }, { createdAt: "desc" }] });
  return NextResponse.json({ data: items });
}

export async function POST(request: Request) {
  const parsed = feedbackSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid feedback", details: parsed.error.flatten() }, { status: 422 });
  }

  const created = await db.feedback.create({ data: parsed.data });
  return NextResponse.json({ data: created }, { status: 201 });
}
