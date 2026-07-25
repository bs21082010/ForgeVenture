import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET() {
  const [projects, members, news, resources, messages, joinRequests, ideas, siteContent] = await Promise.all([
    prisma.project.findMany({ orderBy: { order: "asc" } }),
    prisma.teamMember.findMany({ orderBy: { order: "asc" } }),
    prisma.newsItem.findMany({ orderBy: { order: "asc" } }),
    prisma.resource.findMany({ orderBy: { order: "asc" } }),
    prisma.message.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.joinRequest.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.message.findMany({ where: { subject: "idea" }, orderBy: { createdAt: "desc" } }),
    prisma.siteContent.findUnique({ where: { id: 1 } }),
  ]);

  return NextResponse.json({
    projects: projects.map(p => ({ ...p, tags: JSON.parse(p.tags || "[]"), works: JSON.parse(p.works || "[]") })),
    members,
    news,
    resources,
    messages,
    joinRequests,
    ideas,
    siteContent: siteContent ? JSON.parse(siteContent.data) : {},
  });
}
