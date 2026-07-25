"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Member { id: string; name: string; role: string; bio: string | null; avatar: string; }

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>([]);
  useEffect(() => { fetch("/api/itc/members").then(r => r.json()).then(setMembers); }, []);
  return (
    <div style={{ padding: "120px 0 60px" }}>
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">Our People</div>
          <h2>Member Portal</h2>
          <p>Meet the council members building the future.</p>
        </div>
        <div className="members-grid">
          {members.map(m => (
            <div key={m.id} className="member-card">
              <div className="member-avatar">{m.avatar}</div>
              <h4>{m.name}</h4>
              <div className="member-role">{m.role}</div>
              <p>{m.bio || ""}</p>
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
