"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface NewsItem { id: string; icon: string; title: string; date: string | null; body: string; }

export default function NewsPage() {
  const [items, setItems] = useState<NewsItem[]>([]);
  useEffect(() => { fetch("/api/itc/news").then(r => r.json()).then(setItems); }, []);
  return (
    <div style={{ padding: "120px 0 60px" }}>
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">Latest</div>
          <h2>News & Updates</h2>
          <p>Releases, announcements and what the council is working on.</p>
        </div>
        <div style={{ display: "grid", gap: 20, maxWidth: 700, margin: "0 auto" }}>
          {items.map(n => (
            <div key={n.id} className="program-card">
              <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                <div style={{ fontSize: 28 }}>{n.icon}</div>
                <div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 6 }}>
                    <h3 style={{ fontSize: "1.1rem" }}>{n.title}</h3>
                    {n.date && <span style={{ color: "var(--muted2)", fontSize: 12 }}>{n.date}</span>}
                  </div>
                  <p style={{ color: "var(--muted)", fontSize: 14 }}>{n.body}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ textAlign: "center", marginTop: 40 }}>
        <Link href="/" className="btn btn-ghost">← Back to Home</Link>
      </div>
    </div>
  );
}
