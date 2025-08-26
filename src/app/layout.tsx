import "./globals.css";
import type { Metadata } from "next";
import MenuBar from "@/components/MenuBar";

export const metadata: Metadata = {
  title: "Recruitment App",
  description: "Recruitment platform",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>
        {/* <MenuBar /> */}
        <div style={{ marginLeft: 80 }}>{children}</div>
      </body>
    </html>
  );
}
