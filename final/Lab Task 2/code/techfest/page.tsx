import Link from "next/link";
import { events } from "./data";
import EventCard from "./components/EventCard";

export default function TechFestPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-10">

      {/* Hero */}
      <section className="rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-700 p-10 text-white">
        <h1 className="text-4xl font-bold md:text-5xl">
          AIUB Tech Fest 2026
        </h1>

        <p className="mt-4 text-lg text-blue-100">
          Explore technology, innovation, coding and creativity.
          Join us for an exciting tech festival!
        </p>

        <Link
          href="/techfest/register"
          className="mt-6 inline-block rounded-lg bg-white px-6 py-3 font-bold text-blue-700"
        >
          Register Now
        </Link>
      </section>

      {/* Statistics */}
      <section className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl bg-white p-6 text-center shadow">
          <h2 className="text-3xl font-bold text-blue-600">6</h2>
          <p className="text-gray-600">Total Events</p>
        </div>

        <div className="rounded-xl bg-white p-6 text-center shadow">
          <h2 className="text-3xl font-bold text-blue-600">560</h2>
          <p className="text-gray-600">Total Seats</p>
        </div>

        <div className="rounded-xl bg-white p-6 text-center shadow">
          <h2 className="text-3xl font-bold text-blue-600">3</h2>
          <p className="text-gray-600">Categories</p>
        </div>
      </section>

      {/* Featured Events */}
      <section className="mt-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-3xl font-bold text-gray-900">
            Featured Events
          </h2>

          <Link
            href="/techfest/events"
            className="font-semibold text-blue-600"
          >
            View All Events →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.slice(0, 3).map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

    </main>
  );
}