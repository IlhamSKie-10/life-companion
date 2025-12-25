import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();
  const habit = await prisma.habit.create({ data: body });
  return NextResponse.json(habit);
}

export async function GET() {
  const habits = await prisma.habit.findMany({ include: { logs: true }});
  return NextResponse.json(habits);
}
