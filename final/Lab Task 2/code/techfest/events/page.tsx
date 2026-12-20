
"use client";

import { useState } from "react";
import { events, categories } from "../data";
import EventCard from "../components/EventCard";

export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredEvents =
    selectedCategory === "All"
      ? events
      : events.filter(
          (event) => event.category === selectedCategory
        );

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">

      <h1 className="mb-3 text-4xl font-bold text-gray-900">
        All Events
      </h1>

      <p className="mb-8 text-gray-600">
        Explore all the exciting events at AIUB Tech Fest 2026.
      </p>

      {/* Category Filters */}
      <div className="mb-8 flex flex-wrap gap-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={
              selectedCategory === category
                ? "rounded-full bg-blue-600 px-5 py-2 font-semibold text-white"
                : "rounded-full bg-gray-200 px-5 py-2 font-semibold text-gray-700 hover:bg-gray-300"
            }
          >
            {category}
          </button>
        ))}
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredEvents.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>

      {filteredEvents.length === 0 && (
        <p className="text-gray-600">No events found.</p>
      )}

    </main>
  );
}
