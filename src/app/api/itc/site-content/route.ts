import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET() {
  const content = await prisma.siteContent.findUnique({ where: { id: 1 } });
  return NextResponse.json(content ? JSON.parse(content.data) : {});
}

export async function PUT(req: Request) {
  const body = await req.json();
  const content = await prisma.siteContent.upsert({
    where: { id: 1 },
    update: { data: JSON.stringify(body), updatedAt: new Date() },
    create: { id: 1, data: JSON.stringify(body) },
  });
  return NextResponse.json(JSON.parse(content.data));
}
