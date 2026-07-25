"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function IdeaPortalPage() {
  const [ideas, setIdeas] = useState<any[]>([]);
  const [done, setDone] = useState(false);
  const [filter, setFilter] = useState("all");

  useEffect(() => { fetch("/api/itc/ideas").then(r => r.json()).then(setIdeas); }, []);

  async function submitIdea(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const res = await fetch("/api/itc/ideas", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data),
    });
    if (res.ok) { setDone(true); form.reset(); fetch("/api/itc/ideas").then(r => r.json()).then(setIdeas); }
  }

  return (
    <div style={{ padding: "120px 0 60px" }}>
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">Share Your Idea</div>
          <h2>Idea Portal</h2>
          <p>Submit your project ideas and help shape what the council builds next.</p>
        </div>

        <div className="contact-form" style={{ maxWidth: 560, margin: "0 auto 40px" }}>
          {done ? (
            <p style={{ color: "var(--primary)", fontWeight: 600, textAlign: "center", padding: 20 }}>Idea submitted! Thanks for contributing.</p>
          ) : (
            <form onSubmit={submitIdea}>
              <div className="field"><label>Your Name</label><input name="name" required /></div>
              <div className="field"><label>Email</label><input name="email" type="email" required /></div>
              <div className="field"><label>Your Idea</label><textarea name="idea" rows={4} required></textarea></div>
              <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>Submit Idea</button>
            </form>
          )}
        </div>

        <div className="section-header" style={{ marginTop: 60 }}>
          <h3 style={{ fontSize: "1.5rem" }}>Submitted Ideas</h3>
        </div>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          {ideas.map((idea: any) => (
            <div key={idea.id} className="idea-item" style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "16px 20px", marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <h4 style={{ fontSize: "1rem", marginBottom: 4 }}>{idea.name}</h4>
                  <p style={{ color: "var(--muted)", fontSize: 14 }}>{idea.message}</p>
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
