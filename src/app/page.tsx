"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Project {
  id: string; slug: string; icon: string; title: string; description: string;
  category: string; tags: string[]; link: string | null; works: { name: string; done: boolean }[];
  isUpcoming: boolean; status: string | null;
}

interface Member { id: string; name: string; role: string; bio: string | null; avatar: string; }

export default function HomePage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [upcoming, setUpcoming] = useState<Project[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [filter, setFilter] = useState("all");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [faq, setFaq] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/itc/projects").then(r => r.json()).then(d => {
      setProjects(d.filter((p: Project) => !p.isUpcoming));
      setUpcoming(d.filter((p: Project) => p.isUpcoming));
    });
    fetch("/api/itc/members").then(r => r.json()).then(setMembers);
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filtered = filter === "all" ? projects : projects.filter(p => p.category === filter);

  const scroll = (sel: string, amt: number) => {
    document.querySelector(sel)?.scrollBy({ left: amt, behavior: "smooth" });
  };

  const faqData = [
    { q: "What is the Innovation Tech Council?", a: "ITC is a collective of builders — security engineers, educators, and product thinkers — who turn bold ideas into production-grade software." },
    { q: "What types of projects do you build?", a: "We focus on cybersecurity tools (EDR, firewalls), education technology (teacher assistance, learning platforms), and AI-powered solutions." },
    { q: "How can I join the council?", a: "Visit our Join page and fill out the application. We look for builders passionate about creating real products." },
    { q: "Do you invest in external projects?", a: "Our primary focus is building our own products, but we occasionally partner with aligned projects. Reach out through the contact page." },
    { q: "What is the Idea Portal?", a: "The Idea Portal is where anyone can submit project ideas and vote on what the council should build next." },
  ];

  return (
    <>
      <header className={`navbar${scrolled ? " scrolled" : ""}`}>
        <div className="container nav-inner">
          <Link href="/" className="logo">
            <span className="logo-mark">ITC</span>
            <span className="logo-text">Innovation Tech Council</span>
          </Link>
          <nav className={`nav-links${menuOpen ? " open" : ""}`}>
            <a href="#programs" onClick={() => setMenuOpen(false)}>Programs</a>
            <a href="#portfolio" onClick={() => setMenuOpen(false)}>Portfolio</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#team" onClick={() => setMenuOpen(false)}>Team</a>
            <Link href="/resources" onClick={() => setMenuOpen(false)}>Resources</Link>
            <Link href="/news" onClick={() => setMenuOpen(false)}>News</Link>
            <Link href="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
            <Link href="/idea-portal" onClick={() => setMenuOpen(false)}>Idea Portal</Link>
            <Link href="/admin" className="nav-cta" onClick={() => setMenuOpen(false)}>Admin</Link>
          </nav>
          <button className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-bg" aria-hidden="true" />
          <div className="container hero-inner">
            <span className="section-eyebrow">Innovation · Security · Education</span>
            <h1 className="hero-title">
              <span>We shape </span><span className="highlight">innovative ideas</span><span> into existence.</span>
            </h1>
            <p className="hero-sub">
              The Innovation Tech Council is a collective of builders turning bold concepts into
              real, production-grade software — from endpoint security to education tooling.
            </p>
            <div className="hero-actions">
              <a href="#portfolio" className="btn btn-primary">Explore Projects</a>
              <Link href="/join" className="btn btn-ghost">Join the Council</Link>
            </div>
          </div>
        </section>

        <section className="partners">
          <div className="container">
            <div className="partners-label">Our Partners &amp; Ecosystem</div>
            <div className="partners-grid">
              <span style={{ fontFamily: "var(--font-space-grotesk)", fontWeight: 700, fontSize: 14, opacity: 0.4, color: "var(--text)" }}>Security</span>
              <span style={{ fontFamily: "var(--font-space-grotesk)", fontWeight: 700, fontSize: 14, opacity: 0.4, color: "var(--text)" }}>Education</span>
              <span style={{ fontFamily: "var(--font-space-grotesk)", fontWeight: 700, fontSize: 14, opacity: 0.4, color: "var(--text)" }}>AI</span>
              <span style={{ fontFamily: "var(--font-space-grotesk)", fontWeight: 700, fontSize: 14, opacity: 0.4, color: "var(--text)" }}>Innovation</span>
              <span style={{ fontFamily: "var(--font-space-grotesk)", fontWeight: 700, fontSize: 14, opacity: 0.4, color: "var(--text)" }}>Research</span>
              <span style={{ fontFamily: "var(--font-space-grotesk)", fontWeight: 700, fontSize: 14, opacity: 0.4, color: "var(--text)" }}>Development</span>
            </div>
          </div>
        </section>

        <section className="section" id="programs">
          <div className="container">
            <div className="section-header">
              <div className="section-eyebrow">Our Programs</div>
              <h2>Building the future of security &amp; education</h2>
              <p>From concept to production — we fund, incubate, and accelerate projects that matter.</p>
            </div>
            <div className="programs-grid">
              {[
                { num: "01", title: "Security Software", desc: "Endpoint detection, firewalls, and cybersecurity tools built for the modern threat landscape.", icon: "shield" },
                { num: "02", title: "Education Tools", desc: "AI-powered teacher assistance and learning platforms that transform how educators teach.", icon: "education" },
                { num: "03", title: "Incubation Program", desc: "End-to-end support from funding to GTM. Strategic partnerships, marketing, PR, and technical guidance.", icon: "incubation" },
                { num: "04", title: "Idea Incubation", desc: "Turn bold concepts into working products. Our council of builders takes ideas from sketch to ship.", icon: "idea" },
              ].map((p, i) => (
                <div key={p.num} className="program-card anim-in" data-num={p.num} style={{ animationDelay: `${i * 0.1}s` }}>
                  <div className="program-icon">
                    {p.icon === "shield" ? (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                    ) : p.icon === "education" ? (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                    ) : p.icon === "incubation" ? (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>
                    ) : (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/></svg>
                    )}
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-alt" id="services">
          <div className="container">
            <div className="section-header">
              <div className="section-eyebrow">What We Provide</div>
              <h2>Beyond capital — full ecosystem support</h2>
              <p>We do the impossible. In tech, it takes an entire ecosystem to transform ideas into industry leaders.</p>
            </div>
            <div className="services-list">
              {["Strategic Partnerships", "GTM & Marketing Support", "Website Design & Development", "PR Strategy", "Social Media Growth", "Technical Architecture", "Security Audits", "Community Building", "Product Strategy", "Post-Launch Support", "User Acquisition"].map((s, i) => (
                <div key={i} className="service-item anim-in" style={{ animationDelay: `${i * 0.05}s` }}>
                  <span className="service-num">{String(i + 1).padStart(2, "0")}</span>
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="portfolio">
          <div className="container">
            <div className="section-header">
              <div className="section-eyebrow">Our Work</div>
              <h2>Projects we've brought to life</h2>
              <p>A growing portfolio of tools built by the council. Each one started as an idea.</p>
            </div>

            <div className="filters">
              {["all", "security", "education"].map(f => (
                <button key={f} className={`filter${filter === f ? " active" : ""}`} onClick={() => setFilter(f)}>{f.charAt(0).toUpperCase() + f.slice(1)}</button>
              ))}
            </div>

            <div className="portfolio-scroll" id="projectGrid">
              {filtered.map(p => (
                <article key={p.id} className="portfolio-card" data-category={p.category}>
                  <span className="portfolio-tag">{p.category}</span>
                  <h3>{p.title}</h3>
                  <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 14 }}>{p.description}</p>
                  <ul className="tags">
                    {(Array.isArray(p.tags) ? p.tags : []).map(t => <li key={t}>{t}</li>)}
                  </ul>
                  {p.works && p.works.length > 0 && (
                    <div className="works-progress">
                      <div className="works-bar"><div className="works-fill" style={{ width: `${Math.round((p.works.filter(w => w.done).length / p.works.length) * 100)}%` }} /></div>
                      <div className="works-label">{p.works.filter(w => w.done).length}/{p.works.length} completed</div>
                    </div>
                  )}
                  {p.link && <Link href={p.link} className="portfolio-arrow">→</Link>}
                </article>
              ))}
            </div>
            <div className="carousel-nav">
              <button className="carousel-btn" onClick={() => scroll("#projectGrid", -400)}>←</button>
              <button className="carousel-btn" onClick={() => scroll("#projectGrid", 400)}>→</button>
            </div>

            <div className="upcoming">
              <div className="section-header" style={{ marginTop: "clamp(40px, 6vw, 80px)" }}>
                <div className="section-eyebrow">In the Lab</div>
                <h2>Upcoming projects</h2>
                <p>Currently in development — ideas the council is actively shaping into reality.</p>
              </div>
              <div className="portfolio-scroll">
                {upcoming.map(p => (
                  <article key={p.id} className="portfolio-card" style={{ opacity: 0.85 }}>
                    <span className="status-pill">{p.status || "In Development"}</span>
                    <h3 style={{ marginTop: 14 }}>{p.title}</h3>
                    <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 14 }}>{p.description}</p>
                    <ul className="tags">{(Array.isArray(p.tags) ? p.tags : []).map(t => <li key={t}>{t}</li>)}</ul>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section section-alt" id="about">
          <div className="container">
            <div className="about-grid">
              <div className="about-text">
                <div className="section-eyebrow">Who we are</div>
                <h2>A council for builders, not bystanders</h2>
                <p>Innovation Tech Council is where ideas meet execution. We take rough concepts and engineer them into dependable software. Our strength is in diversity — security engineers, educators, and product thinkers working side by side.</p>
                <p>We believe the best products come from small, focused teams that own their work from sketch to ship.</p>
                <Link href="/join" className="btn btn-primary" style={{ marginTop: 24 }}>Join the Council</Link>
              </div>
              <div className="about-visual">
                <div className="about-sphere" />
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="team">
          <div className="container">
            <div className="section-header">
              <div className="section-eyebrow">Our Team</div>
              <h2>Built by founders, for innovators</h2>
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
        </section>

        <section className="section section-alt" id="faq">
          <div className="container">
            <div className="section-header">
              <div className="section-eyebrow">FAQ</div>
              <h2>Frequently asked questions</h2>
              <p>No worries, here you can find all the answers.</p>
            </div>
            <div className="faq-list">
              {faqData.map((item, i) => (
                <div key={i} className={`faq-item${faq === i ? " open" : ""}`}>
                  <button className="faq-q" onClick={() => setFaq(faq === i ? null : i)}>
                    {item.q} <span className="faq-icon">+</span>
                  </button>
                  <div className="faq-a"><p>{item.a}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="container">
            <div className="contact-grid">
              <div>
                <div className="section-eyebrow">Get in touch</div>
                <h2 style={{ fontSize: "clamp(1.8rem,4vw,2.6rem)", margin: "14px 0 12px" }}>Have an idea? Let's build it.</h2>
                <p style={{ color: "var(--muted)", marginBottom: 20 }}>Reach out to the council to collaborate, contribute, or just say hello.</p>
              </div>
              <div className="contact-form">
                <form action="/api/itc/messages" method="POST">
                  <div className="field"><label>Name</label><input name="name" required /></div>
                  <div className="field"><label>Email</label><input name="email" type="email" required /></div>
                  <div className="field"><label>Subject</label><input name="subject" /></div>
                  <div className="field"><label>Message</label><textarea name="message" rows={4} required></textarea></div>
                  <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>Send Message</button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="logo"><span className="logo-mark">ITC</span><span>Innovation Tech Council</span></div>
              <p>Innovation Tech Council<br /><small style={{ color: "var(--muted)" }}>Shaping innovative ideas into existence.</small></p>
            </div>
            <div className="footer-col">
              <h5>Programs</h5>
              <a href="#programs">Security Software</a>
              <a href="#programs">Education Tools</a>
              <a href="#programs">Incubation</a>
            </div>
            <div className="footer-col">
              <h5>Resources</h5>
              <Link href="/resources">Resource Hub</Link>
              <Link href="/news">News & Updates</Link>
              <Link href="/idea-portal">Idea Portal</Link>
              <Link href="/members">Member Portal</Link>
            </div>
            <div className="footer-col">
              <h5>Connect</h5>
              <Link href="/contact">Contact Us</Link>
              <Link href="/join">Join the Council</Link>
              <Link href="/admin">Admin Portal</Link>
            </div>
          </div>
          <div className="footer-bottom">
            <span>&copy; 2026 Innovation Tech Council. All rights reserved.</span>
            <span>Built with purpose.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
