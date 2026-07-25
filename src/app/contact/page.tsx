"use client";

import { useState } from "react";
import Link from "next/link";

export default function ContactPage() {
  const [done, setDone] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const res = await fetch("/api/itc/messages", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data),
    });
    if (res.ok) { setDone(true); form.reset(); }
  }

  return (
    <div style={{ padding: "120px 0 60px" }}>
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">Get in touch</div>
          <h2>Have an idea? Let's build it.</h2>
          <p>Reach out to the council to collaborate, contribute, or just say hello.</p>
        </div>
        <div className="contact-form" style={{ maxWidth: 560, margin: "0 auto" }}>
          {done ? (
            <p style={{ color: "var(--primary)", fontWeight: 600, textAlign: "center", padding: 20 }}>Message sent! We'll be in touch.</p>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="field"><label>Name</label><input name="name" required /></div>
              <div className="field"><label>Email</label><input name="email" type="email" required /></div>
              <div className="field"><label>Subject</label><input name="subject" /></div>
              <div className="field"><label>Message</label><textarea name="message" rows={4} required></textarea></div>
              <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>Send Message</button>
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
