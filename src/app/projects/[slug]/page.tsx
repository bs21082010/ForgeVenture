"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

interface Project {
  id: string; slug: string; icon: string; title: string; description: string;
  category: string; tags: string[]; link: string | null; works: { name: string; done: boolean }[];
  isUpcoming: boolean; status: string | null;
}

const details: Record<string, { badge: string; gradient: string; features: { icon: string; title: string; desc: string }[]; why: string; whyTitle: string; statusLabel: string; statusDesc: string }> = {
  edr: {
    badge: "Security · Real-time",
    gradient: "Detection & Response",
    features: [
      { icon: "🔍", title: "Behavioral Detection", desc: "Spots suspicious behavior patterns before signatures exist." },
      { icon: "⚡", title: "Automated Response", desc: "Isolates compromised endpoints the moment a threat is confirmed." },
      { icon: "📊", title: "Forensics & Timeline", desc: "Reconstruct attack chains with a full activity timeline." },
      { icon: "☁️", title: "Cloud Console", desc: "Manage thousands of endpoints from a single dashboard." },
    ],
    whyTitle: "Security that keeps up",
    why: "Traditional antivirus lags behind modern, fileless attacks. EDR closes that gap with continuous monitoring and instant containment — so a single compromised laptop can't become a breach.",
    statusLabel: "Security",
    statusDesc: "Endpoint protection & threat response.",
  },
  firewall: {
    badge: "Security · Network",
    gradient: "guard your perimeter",
    features: [
      { icon: "🚦", title: "Adaptive Rules", desc: "Rules that learn and tighten based on live traffic patterns." },
      { icon: "🔬", title: "Deep Inspection", desc: "Inspects payloads, not just headers, to catch hidden threats." },
      { icon: "📈", title: "Traffic Analytics", desc: "Visualize flows and spot anomalies in real time." },
      { icon: "🧩", title: "Easy Policy Manager", desc: "Define network policy in plain language, not arcane syntax." },
    ],
    whyTitle: "Perimeter control, simplified",
    why: "Network security shouldn't require a PhD to configure. Our firewall makes strong perimeter defense accessible, with sane defaults and powerful controls when you need them.",
    statusLabel: "Security",
    statusDesc: "Network perimeter & filtering.",
  },
  "teacher-assistant": {
    badge: "Education · AI",
    gradient: "Assistance Tool",
    features: [
      { icon: "📝", title: "Lesson Planning", desc: "Generate structured lesson plans aligned to your curriculum." },
      { icon: "✅", title: "Smart Grading", desc: "Draft feedback and rubric scoring to save hours each week." },
      { icon: "💬", title: "Student Support", desc: "Personalized practice and explanations for each learner." },
      { icon: "🗂️", title: "Resource Library", desc: "Organize and reuse materials across classes and terms." },
    ],
    whyTitle: "Give teachers their time back",
    why: "Great teaching is human — but the paperwork isn't. This tool handles the repetitive load so educators can focus on what matters: their students.",
    statusLabel: "Education",
    statusDesc: "AI productivity for educators.",
  },
};

export default function ProjectPage() {
  const { slug } = useParams();
  const [project, setProject] = useState<Project | null>(null);

  useEffect(() => {
    fetch("/api/itc/projects").then(r => r.json()).then((projects: Project[]) => {
      setProject(projects.find((p: Project) => p.slug === slug) || null);
    });
  }, [slug]);

  const d = details[slug as string];

  if (!project || !d) {
    return <div style={{ padding: "140px 0", textAlign: "center" }}><p style={{ color: "var(--muted)" }}>Project not found</p><Link href="/" className="btn btn-ghost" style={{ marginTop: 20 }}>← Back to Home</Link></div>;
  }

  return (
    <>
      <header className="navbar scrolled">
        <div className="container nav-inner">
          <Link href="/" className="logo">
            <span className="logo-mark">ITC</span>
            <span className="logo-text">Innovation Tech Council</span>
          </Link>
          <Link href="/#portfolio" className="btn btn-ghost">← Back to projects</Link>
        </div>
      </header>

      <main>
        <section className="hero" style={{ paddingTop: 140 }}>
          <div className="hero-bg" aria-hidden="true" />
          <div className="container hero-inner">
            <span className="section-eyebrow">{d.badge}</span>
            <h1 className="hero-title" style={{ fontSize: "clamp(2rem,5vw,4rem)", textTransform: "none", letterSpacing: 0 }}>
              {project.icon} {project.title.replace(/—.+/, "")} <span style={{ color: "var(--primary)" }}>{d.gradient}</span>
            </h1>
            <p className="hero-sub">{project.description}</p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-header" style={{ textAlign: "left", margin: "0 0 30px" }}>
              <div className="section-eyebrow">Overview</div>
              <h2>What it does</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px,100%),1fr))", gap: 20 }}>
              {d.features.map((f, i) => (
                <div key={i} className="program-card" style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 32, marginBottom: 12 }}>{f.icon}</div>
                  <h4 style={{ marginBottom: 8 }}>{f.title}</h4>
                  <p style={{ color: "var(--muted)", fontSize: 14 }}>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-alt">
          <div className="container">
            <div className="about-grid">
              <div className="about-text">
                <div className="section-eyebrow">Why we built it</div>
                <h2>{d.whyTitle}</h2>
                <p>{d.why}</p>
              </div>
              <div>
                <div className="program-card">
                  <div style={{ fontSize: 12, color: "var(--muted2)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Status</div>
                  <h4 style={{ color: "var(--primary)" }}>Active</h4>
                  <p style={{ color: "var(--muted)", fontSize: 13 }}>Currently in active development and deployment.</p>
                </div>
                <div className="program-card" style={{ marginTop: 16 }}>
                  <div style={{ fontSize: 12, color: "var(--muted2)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Category</div>
                  <h4 style={{ color: "var(--primary)" }}>{d.statusLabel}</h4>
                  <p style={{ color: "var(--muted)", fontSize: 13 }}>{d.statusDesc}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <div className="logo"><span className="logo-mark">ITC</span><span>Innovation Tech Council</span></div>
          <Link href="/contact" className="btn btn-ghost">Contact us</Link>
          <p style={{ color: "var(--muted2)", fontSize: 13 }}>&copy; 2026 Innovation Tech Council. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
