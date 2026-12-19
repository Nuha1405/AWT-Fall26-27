
import Link from "next/link";

export default function RegistrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <nav style={{
        padding: "20px",
        backgroundColor: "#222",
        display: "flex",
        gap: "25px",
      }}>
        <Link href="/registration" style={{ color: "white" }}>
          Home
        </Link>

        <Link href="/registration/courses" style={{ color: "white" }}>
          Courses
        </Link>

        <Link href="/registration/register" style={{ color: "white" }}>
          Register
        </Link>
      </nav>

      <main style={{ padding: "25px" }}>
        {children}
      </main>
    </div>
  );
}
