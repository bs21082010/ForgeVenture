import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET() {
  const items = await prisma.resource.findMany({ orderBy: { order: "asc" } });
  return NextResponse.json(items);
}

export async function POST(req: Request) {
  const body = await req.json();
  const item = await prisma.resource.create({
    data: { icon: body.icon || "📄", title: body.title, description: body.description, type: body.type || "Guide", link: body.link, order: body.order || 0 },
  });
  return NextResponse.json(item);
}

export async function PUT(req: Request) {
  const body = await req.json();
  const item = await prisma.resource.update({
    where: { id: body.id },
    data: { icon: body.icon, title: body.title, description: body.description, type: body.type, link: body.link },
  });
  return NextResponse.json(item);
}

export async function DELETE(req: Request) {
  const { id } = await req.json();
  await prisma.resource.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
