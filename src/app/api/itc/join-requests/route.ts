import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET() {
  const items = await prisma.joinRequest.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(items);
}

export async function POST(req: Request) {
  const body = await req.json();
  const item = await prisma.joinRequest.create({
    data: {
      role: body.role,
      name: body.name,
      schoolNumber: body.schoolNumber,
      house: body.house,
      class: body.class,
      section: body.section,
      whyJoin: body.whyJoin,
    },
  });
  return NextResponse.json(item, { status: 201 });
}

export async function DELETE(req: Request) {
  const { id } = await req.json();
  await prisma.joinRequest.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
