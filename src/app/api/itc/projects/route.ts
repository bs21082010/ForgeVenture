import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET() {
  const projects = await prisma.project.findMany({ orderBy: { order: "asc" } });
  const parsed = projects.map(p => ({ ...p, tags: JSON.parse(p.tags || "[]"), works: JSON.parse(p.works || "[]") }));
  return NextResponse.json(parsed);
}

export async function POST(req: Request) {
  const body = await req.json();
  const project = await prisma.project.create({
    data: {
      slug: body.slug,
      icon: body.icon || "📦",
      title: body.title,
      description: body.description,
      category: body.category || "other",
      tags: JSON.stringify(body.tags || []),
      link: body.link,
      works: JSON.stringify(body.works || []),
      isUpcoming: body.isUpcoming || false,
      status: body.status,
      order: body.order || 0,
    },
  });
  return NextResponse.json(project);
}

export async function PUT(req: Request) {
  const body = await req.json();
  const project = await prisma.project.update({
    where: { id: body.id },
    data: {
      title: body.title,
      description: body.description,
      category: body.category,
      tags: JSON.stringify(body.tags || []),
      link: body.link,
      works: JSON.stringify(body.works || []),
      isUpcoming: body.isUpcoming,
      status: body.status,
      icon: body.icon,
      slug: body.slug,
    },
  });
  return NextResponse.json(project);
}

export async function DELETE(req: Request) {
  const { id } = await req.json();
  await prisma.project.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
