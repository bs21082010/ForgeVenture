import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET() {
  const items = await prisma.message.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(items);
}

export async function POST(req: Request) {
  const body = await req.json();
  const item = await prisma.message.create({
    data: { name: body.name, email: body.email, subject: body.subject, message: body.message },
  });
  return NextResponse.json(item, { status: 201 });
}

export async function DELETE(req: Request) {
  const { id } = await req.json();
  await prisma.message.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
