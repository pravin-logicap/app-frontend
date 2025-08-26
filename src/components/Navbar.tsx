"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { getToken, logout } from "@/lib/auth";
import { useEffect, useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isAuthed, setIsAuthed] = useState(false);

  useEffect(() => {
    setIsAuthed(!!getToken());
  }, [pathname]);

  const handleLogout = () => {
    logout();
    setIsAuthed(false);
    router.push("/auth/login");
  };

  return (
    <nav style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0.75rem 1rem",
      borderBottom: "1px solid #e5e7eb",
      background: "var(--color-surface)",
      position: "sticky",
      top: 0,
      zIndex: 10,
      boxShadow: "var(--shadow-sm)",
    }}>
      <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
        <Link href="/" style={{ fontWeight: 700, color: "var(--color-primary)" }}>Recruitment</Link>
        <Link href="/recruitments">Listings</Link>
        <Link href="/auth/ad-login" style={{ fontWeight: 700, color: "var(--color-primary)" }}>Ad Login</Link>
      </div>
      <div style={{ display: "flex", gap: "0.75rem" }}>
        <Link href="/auth/admin">Admin Login</Link>
        {!isAuthed ? (
          <>
            <Link href="/auth/login">Login</Link>
            <Link href="/auth/register">Register</Link>
          </>
        ) : (
          <button onClick={handleLogout} style={{ cursor: "pointer", background: "var(--color-primary)" }}>Logout</button>
        )}
      </div>
    </nav>
  );
} 