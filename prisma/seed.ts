import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  const passwordHash = await bcrypt.hash("demo1234", 12);

  const demoUser = await prisma.user.upsert({
    where: { email: "demo@ventureforge.io" },
    update: {},
    create: {
      email: "demo@ventureforge.io",
      name: "Demo User",
      passwordHash,
      role: "ENTREPRENEUR",
      organization: "VentureForge Demo",
    },
  });
  console.log("Created demo user:", demoUser.email);

  const adminUser = await prisma.user.upsert({
    where: { email: "admin@ventureforge.io" },
    update: {},
    create: {
      email: "admin@ventureforge.io",
      name: "Admin User",
      passwordHash,
      role: "ADMIN",
      organization: "VentureForge",
    },
  });
  console.log("Created admin user:", adminUser.email);

  await prisma.plan.upsert({
    where: { id: "plan_demo_1" },
    update: {},
    create: {
      id: "plan_demo_1",
      title: "TechStart AI Platform",
      description: "An AI-powered platform for small business automation",
      industry: "Technology",
      region: "IN",
      status: "ACTIVE",
      ownerId: demoUser.id,
      sections: {
        create: [
          { type: "EXECUTIVE_SUMMARY", title: "Executive Summary", content: JSON.stringify({ text: "TechStart aims to democratize AI for small businesses in India." }), order: 0 },
          { type: "MARKET_ANALYSIS", title: "Market Analysis", content: JSON.stringify({ text: "India SME sector: $4.2B addressable market by 2027." }), order: 1 },
        ],
      },
      assumptions: {
        create: [
          { category: "REVENUE", name: "Monthly Subscription Price", value: 49, unit: "USD", isDynamic: true },
          { category: "COSTS", name: "Cloud Infrastructure Monthly", value: 8000, unit: "USD" },
        ],
      },
    },
  });
  console.log("Created plan: TechStart AI Platform");

  await prisma.siteContent.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      data: JSON.stringify({
        hero: {
          badge: "Innovation · Security · Education",
          titleLead: "We shape ",
          titleHighlight: "innovative ideas",
          titleTrail: " into existence.",
          lead: "The Innovation Tech Council is a collective of builders turning bold concepts into real, production-grade software — from endpoint security to education tooling.",
          primaryBtn: "Explore Projects",
          secondaryBtn: "Join the Council",
        },
        about: {
          eyebrow: "Who we are",
          title: "A council for builders, not bystanders",
          body1: "Innovation Tech Council is where ideas meet execution.",
          body2: "We believe the best products come from small, focused teams.",
        },
        settings: {
          siteName: "Innovation Tech Council",
          logoText: "Innovation Tech Council",
          tagline: "Shaping innovative ideas into existence.",
          footerText: "Shaping innovative ideas into existence.",
          accent: "#ff6b00",
        },
      }),
    },
  });

  const projects = [
    { slug: "edr", icon: "🛡️", title: "EDR — Endpoint Detection & Response", description: "Next-generation endpoint protection that detects, investigates, and neutralizes threats in real time.", category: "security", tags: JSON.stringify(["Security", "Threat Intel", "Real-time"]), link: "/projects/edr", works: JSON.stringify([{ name: "Guide", done: true }, { name: "Made", done: true }, { name: "Frontend", done: true }, { name: "Backend", done: true }, { name: "Testing", done: true }]), order: 0 },
    { slug: "firewall", icon: "🔥", title: "Firewall", description: "A smart, rule-driven firewall that guards your network perimeter with adaptive filtering and deep inspection.", category: "security", tags: JSON.stringify(["Security", "Network", "Filtering"]), link: "/projects/firewall", works: JSON.stringify([{ name: "Guide", done: true }, { name: "Made", done: true }, { name: "Frontend", done: true }, { name: "Backend", done: true }, { name: "Testing", done: false }]), order: 1 },
    { slug: "teacher-assistant", icon: "🧑‍🏫", title: "Teacher Assistance Tool", description: "An AI-powered assistant that helps educators plan lessons, grade faster, and support every student.", category: "education", tags: JSON.stringify(["Education", "AI", "Productivity"]), link: "/projects/teacher-assistant", works: JSON.stringify([{ name: "Guide", done: true }, { name: "Made", done: true }, { name: "Frontend", done: true }, { name: "Backend", done: false }, { name: "Testing", done: false }]), order: 2 },
    { slug: "ai-threat-hunter", icon: "🤖", title: "AI Threat Hunter", description: "An autonomous agent that correlates signals across endpoints to surface attacks humans would miss.", category: "security", tags: JSON.stringify(["Security", "AI", "Coming Soon"]), link: null, works: JSON.stringify([]), isUpcoming: true, status: "In Development", order: 3 },
    { slug: "iot-shield", icon: "📡", title: "IoT Shield", description: "Lightweight protection for smart devices and campus sensor networks.", category: "security", tags: JSON.stringify(["Security", "IoT", "Coming Soon"]), link: null, works: JSON.stringify([]), isUpcoming: true, status: "In Development", order: 4 },
    { slug: "learning-analytics", icon: "📚", title: "Learning Analytics Suite", description: "Turn classroom data into insights that help educators act early for at-risk students.", category: "education", tags: JSON.stringify(["Education", "Analytics", "Coming Soon"]), link: null, works: JSON.stringify([]), isUpcoming: true, status: "Planning", order: 5 },
  ];
  for (const p of projects) {
    await prisma.project.upsert({ where: { slug: p.slug }, update: {}, create: p });
  }

  const members = [
    { name: "Amin", role: "Council Lead", bio: "Drives the council's vision and shipping cadence.", avatar: "🧑‍💼", order: 0 },
    { name: "Sara", role: "Security Engineer", bio: "Builds the EDR and firewall cores.", avatar: "👩‍💻", order: 1 },
    { name: "Leo", role: "Education Lead", bio: "Owns the Teacher Assistance Tool.", avatar: "🧑‍🏫", order: 2 },
  ];
  for (const m of members) {
    await prisma.teamMember.create({ data: m });
  }

  const news = [
    { icon: "🚀", title: "EDR v2 Released", date: "2026-07-01", body: "Faster detection engine and a rebuilt cloud console are now live.", order: 0 },
    { icon: "🤝", title: "Monthly Council Meetup", date: "2026-06-15", body: "We demoed three new prototypes and welcomed two new members.", order: 1 },
  ];
  for (const n of news) {
    await prisma.newsItem.create({ data: n });
  }

  const resources = [
    { icon: "📘", title: "EDR Deployment Guide", description: "Step-by-step setup and best practices for rolling out EDR.", type: "Guide", order: 0 },
    { icon: "📄", title: "Firewall Architecture Whitepaper", description: "How our adaptive filtering engine works under the hood.", type: "Whitepaper", order: 1 },
    { icon: "🎥", title: "Teacher Assistant Webinar", description: "Recording of our live walkthrough for educators.", type: "Video", order: 2 },
  ];
  for (const r of resources) {
    await prisma.resource.create({ data: r });
  }

  console.log("\nDatabase seeded successfully with ITC data!");
  console.log("Login: demo@ventureforge.io / demo1234");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
