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
      borderBottom: "1px solid #eee",
      background: "#fff",
      position: "sticky",
      top: 0,
      zIndex: 10,
    }}>
      <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
        <Link href="/">Recruitment</Link>
        <Link href="/recruitments">Listings</Link>
      </div>
      <div style={{ display: "flex", gap: "0.75rem" }}>
        {!isAuthed ? (
          <>
            <Link href="/auth/login">Login</Link>
            <Link href="/auth/register">Register</Link>
          </>
        ) : (
          <button onClick={handleLogout} style={{ cursor: "pointer" }}>Logout</button>
        )}
      </div>
    </nav>
  );
} 