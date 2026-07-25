"use client";

import { useState } from "react";
import Link from "next/link";

export default function JoinPage() {
  const [role, setRole] = useState("teacher");
  const [done, setDone] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const res = await fetch("/api/itc/join-requests", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data),
    });
    if (res.ok) { setDone(true); form.reset(); }
  }

  return (
    <div style={{ padding: "120px 0 60px" }}>
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">Join Us</div>
          <h2>Join the Council</h2>
          <p>Become part of a collective building the future of security and education.</p>
        </div>
        <div className="contact-form" style={{ maxWidth: 560, margin: "0 auto" }}>
          {done ? (
            <p style={{ color: "var(--primary)", fontWeight: 600, textAlign: "center", padding: 20 }}>Application submitted! We'll review and get back to you.</p>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="field">
                <label>I am a...</label>
                <select value={role} onChange={e => setRole(e.target.value)} style={{ background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 10, padding: "12px 14px", color: "var(--text)", fontFamily: "inherit", fontSize: 15 }}>
                  <option value="teacher">Teacher</option>
                  <option value="student">Student</option>
                </select>
              </div>
              <div className="field"><label>Name</label><input name="name" required /></div>
              {role === "student" && (
                <>
                  <div className="field"><label>School Number</label><input name="schoolNumber" /></div>
                  <div className="field"><label>House</label><input name="house" /></div>
                  <div className="field"><label>Class</label><input name="class" /></div>
                  <div className="field"><label>Section</label><input name="section" /></div>
                </>
              )}
              <div className="field"><label>Why do you want to join?</label><textarea name="whyJoin" rows={4} required></textarea></div>
              <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>Submit Application</button>
            </form>
          )}
        </div>
      </div>
      <div style={{ textAlign: "center", marginTop: 40 }}>
        <Link href="/" className="btn btn-ghost">← Back to Home</Link>
      </div>
    </div>
  );
}
