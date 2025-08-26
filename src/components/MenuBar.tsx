"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaBullhorn, FaTrophy, FaTools, FaCreditCard, FaCog, FaBars } from "react-icons/fa";

const menuItems = [
  { label: "Create", icon: (
      <svg width="32" height="32" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="16" fill="#fff" />
        <rect x="14" y="7" width="4" height="18" rx="2" fill="#EA4335" />
        <rect x="7" y="14" width="18" height="4" rx="2" fill="#4285F4" />
        <rect x="14" y="14" width="4" height="4" rx="2" fill="#34A853" />
        <rect x="14" y="14" width="4" height="4" rx="2" fill="#FBBC05" />
      </svg>
    ), href: "/create" },
  { label: "Campaigns", icon: <FaBullhorn size={22} />, href: "/campaigns" },
  { label: "Goals", icon: <FaTrophy size={22} />, href: "/goals" },
  { label: "Tools", icon: <FaTools size={22} />, href: "/tools" },
  { label: "Billing", icon: <FaCreditCard size={22} />, href: "/billing" },
  { label: "Admin", icon: <FaCog size={22} />, href: "/admin" },
];

export default function MenuBar() {
  const pathname = usePathname();
  return (
    <nav
      style={{
        width: 80,
        background: "#f5f6fa",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        borderRight: "1px solid #e0e0e0",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 1000,
      }}
    >
      {/* Google Ads logo */}
      <div style={{ margin: "24px 0 16px 0" }}>
        <img
          src="https://logos-world.net/wp-content/uploads/2022/05/Google-Ads-Logo.jpg"
          alt="Google Ads"
          style={{ width: 36, height: 36 }}
        />
      </div>
      {/* Hamburger icon (optional) */}
      <div style={{ marginBottom: 24 }}>
        <FaBars size={22} color="#888" />
      </div>
      {/* Menu items */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8, width: "100%" }}>
        {menuItems.map((item, idx) => {
          const isActive = pathname === item.href || (item.href === "/campaigns" && pathname === "/");
          return (
            <Link href={item.href} key={item.label} style={{ textDecoration: "none" }}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  padding: "12px 0 6px 0",
                  background: isActive ? "#e3f0fd" : "none",
                  color: isActive ? "#1967d2" : "#555",
                  borderRadius: 20,
                  fontWeight: isActive ? 600 : 400,
                  cursor: "pointer",
                  width: "100%",
                  transition: "background 0.2s, color 0.2s",
                }}
              >
                <div style={{ marginBottom: 2 }}>{item.icon}</div>
                <span style={{ fontSize: 13 }}>{item.label}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
} 