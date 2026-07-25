"use client";

import { useEffect, useState, useCallback } from "react";

interface Tab { id: string; label: string; }
const TABS: Tab[] = [
  { id: "projects", label: "Projects" },
  { id: "members", label: "Members" },
  { id: "news", label: "News" },
  { id: "resources", label: "Resources" },
  { id: "messages", label: "Messages" },
  { id: "applications", label: "Applications" },
  { id: "ideas", label: "Ideas" },
  { id: "siteContent", label: "Site Content" },
];

export default function AdminPage() {
  const [tab, setTab] = useState("projects");
  const [data, setData] = useState<any>({});

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/data");
    const d = await res.json();
    setData(d);
  }, []);

  useEffect(() => { load(); }, [load]);

  const deleteItem = async (endpoint: string, id: string) => {
    await fetch(`/api/itc/${endpoint}`, { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    load();
  };

  return (
    <div style={{ padding: "100px 20px 40px", minHeight: "100vh", background: "var(--bg)" }}>
      <div className="container">
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32 }}>
          <span className="logo-mark">ITC</span>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 700 }}>Admin Portal</h1>
          <div style={{ flex: 1 }} />
          <a href="/" className="btn btn-ghost btn-sm">View Site</a>
        </div>

        <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 32, borderBottom: "1px solid var(--border)", paddingBottom: 2 }}>
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              padding: "10px 20px", borderRadius: "8px 8px 0 0", border: "none", cursor: "pointer",
              background: tab === t.id ? "var(--surface)" : "transparent", color: tab === t.id ? "var(--primary)" : "var(--muted)", fontWeight: 600, fontSize: 14, fontFamily: "inherit",
              borderBottom: tab === t.id ? "2px solid var(--primary)" : "2px solid transparent",
            }}>{t.label}</button>
          ))}
        </div>

        {tab === "projects" && (
          <Table
            columns={["Icon", "Title", "Category", "Slug", "Upcoming"]}
            rows={data.projects || []}
            renderRow={(p: any) => (
              <tr key={p.id}>
                <td style={{ fontSize: 20 }}>{p.icon}</td>
                <td style={{ fontWeight: 500 }}>{p.title}</td>
                <td><span className="portfolio-tag">{p.category}</span></td>
                <td style={{ color: "var(--muted)", fontSize: 13 }}>{p.slug}</td>
                <td>{p.isUpcoming ? "✨" : "—"}</td>
                <td><button onClick={() => deleteItem("projects", p.id)} className="btn btn-sm" style={{ background: "transparent", border: "1px solid #ff3d00", color: "#ff3d00", fontSize: 12 }}>Delete</button></td>
              </tr>
            )}
          />
        )}

        {tab === "members" && (
          <Table columns={["Avatar", "Name", "Role", "Bio"]} rows={data.members || []} renderRow={(m: any) => (
            <tr key={m.id}>
              <td style={{ fontSize: 24 }}>{m.avatar}</td>
              <td style={{ fontWeight: 500 }}>{m.name}</td>
              <td style={{ color: "var(--primary)" }}>{m.role}</td>
              <td style={{ color: "var(--muted)", fontSize: 13 }}>{m.bio}</td>
              <td><button onClick={() => deleteItem("members", m.id)} className="btn btn-sm" style={{ background: "transparent", border: "1px solid #ff3d00", color: "#ff3d00", fontSize: 12 }}>Delete</button></td>
            </tr>
          )} />
        )}

        {tab === "news" && (
          <Table columns={["", "Title", "Date", "Body"]} rows={data.news || []} renderRow={(n: any) => (
            <tr key={n.id}>
              <td style={{ fontSize: 20 }}>{n.icon}</td>
              <td style={{ fontWeight: 500 }}>{n.title}</td>
              <td style={{ color: "var(--muted)", fontSize: 12 }}>{n.date}</td>
              <td style={{ color: "var(--muted)", fontSize: 13 }}>{n.body}</td>
              <td><button onClick={() => deleteItem("news", n.id)} className="btn btn-sm" style={{ background: "transparent", border: "1px solid #ff3d00", color: "#ff3d00", fontSize: 12 }}>Delete</button></td>
            </tr>
          )} />
        )}

        {tab === "resources" && (
          <Table columns={["", "Title", "Type", "Description"]} rows={data.resources || []} renderRow={(r: any) => (
            <tr key={r.id}>
              <td style={{ fontSize: 20 }}>{r.icon}</td>
              <td style={{ fontWeight: 500 }}>{r.title}</td>
              <td><span className="portfolio-tag">{r.type}</span></td>
              <td style={{ color: "var(--muted)", fontSize: 13 }}>{r.description}</td>
              <td><button onClick={() => deleteItem("resources", r.id)} className="btn btn-sm" style={{ background: "transparent", border: "1px solid #ff3d00", color: "#ff3d00", fontSize: 12 }}>Delete</button></td>
            </tr>
          )} />
        )}

        {tab === "messages" && (
          <Table columns={["Name", "Email", "Subject", "Message", "Date"]} rows={data.messages || []} renderRow={(m: any) => (
            <tr key={m.id}>
              <td style={{ fontWeight: 500 }}>{m.name}</td>
              <td style={{ color: "var(--muted)", fontSize: 13 }}>{m.email}</td>
              <td>{m.subject || "—"}</td>
              <td style={{ color: "var(--muted)", fontSize: 13, maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{m.message}</td>
              <td style={{ color: "var(--muted2)", fontSize: 12 }}>{new Date(m.createdAt).toLocaleDateString()}</td>
              <td><button onClick={() => deleteItem("messages", m.id)} className="btn btn-sm" style={{ background: "transparent", border: "1px solid #ff3d00", color: "#ff3d00", fontSize: 12 }}>Delete</button></td>
            </tr>
          )} />
        )}

        {tab === "applications" && (
          <Table columns={["Name", "Role", "School Number", "House", "Class", "Section", "Why Join", "Date"]} rows={data.joinRequests || []} renderRow={(j: any) => (
            <tr key={j.id}>
              <td style={{ fontWeight: 500 }}>{j.name}</td>
              <td><span className="portfolio-tag">{j.role}</span></td>
              <td style={{ color: "var(--muted)", fontSize: 12 }}>{j.schoolNumber || "—"}</td>
              <td style={{ color: "var(--muted)", fontSize: 12 }}>{j.house || "—"}</td>
              <td style={{ color: "var(--muted)", fontSize: 12 }}>{j.class || "—"}</td>
              <td style={{ color: "var(--muted)", fontSize: 12 }}>{j.section || "—"}</td>
              <td style={{ color: "var(--muted)", fontSize: 13, maxWidth: 150, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{j.whyJoin}</td>
              <td style={{ color: "var(--muted2)", fontSize: 12 }}>{new Date(j.createdAt).toLocaleDateString()}</td>
              <td><button onClick={() => deleteItem("join-requests", j.id)} className="btn btn-sm" style={{ background: "transparent", border: "1px solid #ff3d00", color: "#ff3d00", fontSize: 12 }}>Delete</button></td>
            </tr>
          )} />
        )}

        {tab === "ideas" && (
          <Table columns={["Name", "Idea", "Date"]} rows={data.ideas || []} renderRow={(idea: any) => (
            <tr key={idea.id}>
              <td style={{ fontWeight: 500 }}>{idea.name}</td>
              <td style={{ color: "var(--muted)", fontSize: 13 }}>{idea.message}</td>
              <td style={{ color: "var(--muted2)", fontSize: 12 }}>{new Date(idea.createdAt).toLocaleDateString()}</td>
              <td><button onClick={() => deleteItem("messages", idea.id)} className="btn btn-sm" style={{ background: "transparent", border: "1px solid #ff3d00", color: "#ff3d00", fontSize: 12 }}>Delete</button></td>
            </tr>
          )} />
        )}

        {tab === "siteContent" && (
          <div>
            <h3 style={{ marginBottom: 16 }}>Site Content Editor</h3>
            {data.siteContent && (
              <pre style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: 20, fontSize: 13, color: "var(--muted)", overflow: "auto", maxHeight: 500, whiteSpace: "pre-wrap" }}>
                {JSON.stringify(data.siteContent, null, 2)}
              </pre>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function Table({ columns, rows, renderRow }: { columns: string[]; rows: any[]; renderRow: (row: any) => JSX.Element }) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
        <thead>
          <tr style={{ borderBottom: "1px solid var(--border)" }}>
            {columns.map(c => <th key={c} style={{ textAlign: "left", padding: "12px 16px", color: "var(--muted)", fontWeight: 600, fontSize: 12, textTransform: "uppercase", letterSpacing: 1 }}>{c}</th>)}
            <th style={{ width: 80 }} />
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr><td colSpan={columns.length + 1} style={{ padding: 40, textAlign: "center", color: "var(--muted2)" }}>No data yet</td></tr>
          ) : rows.map(renderRow)}
        </tbody>
      </table>
    </div>
  );
}
