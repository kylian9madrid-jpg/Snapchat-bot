import { db } from "@/db";
import { commands } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET() {
  const allCommands = await db.select().from(commands);
  return NextResponse.json(allCommands);
}

export async function POST(req: Request) {
  const { trigger, response } = await req.json();
  const newCommand = await db.insert(commands).values({
    trigger,
    response,
  }).returning();
  return NextResponse.json(newCommand[0]);
}

export async function PATCH(req: Request) {
  const { id, isActive } = await req.json();
  const updated = await db.update(commands)
    .set({ isActive })
    .where(eq(commands.id, id))
    .returning();
  return NextResponse.json(updated[0]);
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing ID" }, { status: 400 });
  
  await db.delete(commands).where(eq(commands.id, id));
  return NextResponse.json({ success: true });
}
