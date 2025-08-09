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
    <div style={{ maxWidth: 1000, margin: "1rem auto", padding: "0 1rem" }}>
      <h1>Recruitments</h1>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={{ textAlign: "left", borderBottom: "1px solid #ddd", padding: "0.5rem" }}>Title</th>
              <th style={{ textAlign: "left", borderBottom: "1px solid #ddd", padding: "0.5rem" }}>Department</th>
              <th style={{ textAlign: "left", borderBottom: "1px solid #ddd", padding: "0.5rem" }}>Status</th>
              <th style={{ textAlign: "left", borderBottom: "1px solid #ddd", padding: "0.5rem" }}>Published</th>
              <th style={{ textAlign: "left", borderBottom: "1px solid #ddd", padding: "0.5rem" }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {items.map((r) => (
              <tr key={r.id}>
                <td style={{ borderBottom: "1px solid #f0f0f0", padding: "0.5rem" }}>{r.title}</td>
                <td style={{ borderBottom: "1px solid #f0f0f0", padding: "0.5rem" }}>{r.department ?? "—"}</td>
                <td style={{ borderBottom: "1px solid #f0f0f0", padding: "0.5rem" }}>{r.status ?? "—"}</td>
                <td style={{ borderBottom: "1px solid #f0f0f0", padding: "0.5rem" }}>{r.publishedAt ? new Date(r.publishedAt).toLocaleDateString() : "—"}</td>
                <td style={{ borderBottom: "1px solid #f0f0f0", padding: "0.5rem" }}>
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