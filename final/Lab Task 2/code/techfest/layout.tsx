
import Link from "next/link";

export default function TechFestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">

      <nav className="flex flex-col gap-4 bg-slate-900 px-6 py-4 text-white md:flex-row md:items-center md:justify-between">

        <Link href="/techfest" className="text-2xl font-bold">
          AIUB Tech Fest 2026
        </Link>

        <div className="flex flex-wrap gap-6">

          <Link href="/techfest" className="hover:text-sky-400">
            Home
          </Link>

          <Link href="/techfest/events" className="hover:text-sky-400">
            Events
          </Link>

          <Link href="/techfest/register" className="hover:text-sky-400">
            Register
          </Link>

        </div>
      </nav>

      {children}

    </div>
  );
}
