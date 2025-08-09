import Link from "next/link";

export default function Home() {
  return (
    <div style={{ maxWidth: 800, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Recruitment Portal</h1>
      <p>Welcome. Please login or explore recruitments.</p>
      <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
        <Link href="/recruitments">View Recruitments</Link>
        <Link href="/auth/login">Login</Link>
        <Link href="/auth/register">Register</Link>
      </div>
    </div>
  );
}
