import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET() {
  const items = await prisma.newsItem.findMany({ orderBy: { order: "asc" } });
  return NextResponse.json(items);
}

export async function POST(req: Request) {
  const body = await req.json();
  const item = await prisma.newsItem.create({
    data: { icon: body.icon || "📰", title: body.title, date: body.date, body: body.body, order: body.order || 0 },
  });
  return NextResponse.json(item);
}

export async function PUT(req: Request) {
  const body = await req.json();
  const item = await prisma.newsItem.update({
    where: { id: body.id },
    data: { icon: body.icon, title: body.title, date: body.date, body: body.body },
  });
  return NextResponse.json(item);
}

export async function DELETE(req: Request) {
  const { id } = await req.json();
  await prisma.newsItem.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
