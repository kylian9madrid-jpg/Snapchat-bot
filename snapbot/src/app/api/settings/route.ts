import { db } from "@/db";
import { settings } from "@/db/schema";
import { NextResponse } from "next/server";

export async function GET() {
  const [data] = await db.select().from(settings).limit(1);
  return NextResponse.json(data || {});
}

export async function POST(req: Request) {
  const body = await req.json();
  const { id, ...rest } = body;

  let result;
  if (id) {
    result = await db.update(settings).set(rest).returning();
  } else {
    result = await db.insert(settings).values(rest).returning();
  }
  
  return NextResponse.json(result[0]);
}
