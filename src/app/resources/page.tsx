"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Resource { id: string; icon: string; title: string; description: string; type: string; link: string | null; }

export default function ResourcesPage() {
  const [items, setItems] = useState<Resource[]>([]);
  useEffect(() => { fetch("/api/itc/resources").then(r => r.json()).then(setItems); }, []);
  return (
    <div style={{ padding: "120px 0 60px" }}>
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">Library</div>
          <h2>Resource Hub</h2>
          <p>Docs, downloads and guides for every project — all in one place.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))", gap: 20 }}>
          {items.map(r => (
            <div key={r.id} className="program-card" style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 32, marginBottom: 14 }}>{r.icon}</div>
              <span className="portfolio-tag" style={{ alignSelf: "flex-start" }}>{r.type}</span>
              <h3 style={{ margin: "10px 0 8px" }}>{r.title}</h3>
              <p style={{ color: "var(--muted)", fontSize: 14, flex: 1 }}>{r.description}</p>
              {r.link && <a href={r.link} style={{ marginTop: 16, color: "var(--primary)", fontWeight: 600, fontSize: 14 }}>View →</a>}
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
