"use client";

import AuthGuard from "@/components/AuthGuard";
import { api, Recruitment } from "@/lib/api";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function RecruitmentsPage() {
  return (
    <AuthGuard>
      <RecruitmentsContent />
    </AuthGuard>
  );
}

function RecruitmentsContent() {
  const [items, setItems] = useState<Recruitment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const run = async () => {
      try {
        const data = await api.get<Recruitment[]>("/recruitments");
        setItems(data);
      } catch (e) {
        setError("Failed to load recruitments. Is the backend running?");
      } finally {
        setLoading(false);
      }
    };
    run();
  }, []);

  if (loading) return <p style={{ padding: "1rem" }}>Loading…</p>;
  if (error) return <p style={{ padding: "1rem", color: "crimson" }}>{error}</p>;

  return (
    <div style={{ maxWidth: 1100, margin: "1rem auto", padding: "0 1rem" }}>
      <h1 style={{ color: "var(--color-primary)" }}>Recruitments</h1>
      <div style={{ overflowX: "auto", background: "var(--color-surface)", border: "1px solid #e5e7eb", borderRadius: "var(--radius)", boxShadow: "var(--shadow-sm)" }}>
        <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: 0 }}>
          <thead>
            <tr style={{ background: "#f8fafc" }}>
              <th style={{ textAlign: "left", borderBottom: "1px solid #e5e7eb", padding: "0.75rem" }}>Title</th>
              <th style={{ textAlign: "left", borderBottom: "1px solid #e5e7eb", padding: "0.75rem" }}>Department</th>
              <th style={{ textAlign: "left", borderBottom: "1px solid #e5e7eb", padding: "0.75rem" }}>Status</th>
              <th style={{ textAlign: "left", borderBottom: "1px solid #e5e7eb", padding: "0.75rem" }}>Published</th>
              <th style={{ textAlign: "left", borderBottom: "1px solid #e5e7eb", padding: "0.75rem" }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {items.map((r) => (
              <tr key={r.id}>
                <td style={{ borderBottom: "1px solid #f1f5f9", padding: "0.75rem" }}>{r.title}</td>
                <td style={{ borderBottom: "1px solid #f1f5f9", padding: "0.75rem" }}>{r.department ?? "—"}</td>
                <td style={{ borderBottom: "1px solid #f1f5f9", padding: "0.75rem" }}>
                  <span style={{
                    display: "inline-block",
                    padding: "0.15rem 0.5rem",
                    borderRadius: 999,
                    background: r.status === "OPEN" ? "#e6f4ea" : r.status === "CLOSED" ? "#fee2e2" : "#fff7ed",
                    color: r.status === "OPEN" ? "#166534" : r.status === "CLOSED" ? "#991b1b" : "#9a3412",
                    border: "1px solid rgba(0,0,0,0.06)",
                  }}>
                    {r.status ?? "—"}
                  </span>
                </td>
                <td style={{ borderBottom: "1px solid #f1f5f9", padding: "0.75rem" }}>{r.publishedAt ? new Date(r.publishedAt).toLocaleDateString() : "—"}</td>
                <td style={{ borderBottom: "1px solid #f1f5f9", padding: "0.75rem" }}>
                  {r.applyUrl ? (
                    <Link href={r.applyUrl} target="_blank">Apply</Link>
                  ) : (
                    <span>—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
} 