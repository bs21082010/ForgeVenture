import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET() {
  const members = await prisma.teamMember.findMany({ orderBy: { order: "asc" } });
  return NextResponse.json(members);
}

export async function POST(req: Request) {
  const body = await req.json();
  const member = await prisma.teamMember.create({
    data: { name: body.name, role: body.role, bio: body.bio, avatar: body.avatar || "👤", order: body.order || 0 },
  });
  return NextResponse.json(member);
}

export async function PUT(req: Request) {
  const body = await req.json();
  const member = await prisma.teamMember.update({
    where: { id: body.id },
    data: { name: body.name, role: body.role, bio: body.bio, avatar: body.avatar },
  });
  return NextResponse.json(member);
}

export async function DELETE(req: Request) {
  const { id } = await req.json();
  await prisma.teamMember.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
