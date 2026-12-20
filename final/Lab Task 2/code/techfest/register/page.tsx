
"use client";

import { useEffect, useState, type FormEvent } from "react";
import { events } from "../data";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedEvent, setSelectedEvent] = useState("");
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    event: "",
  });
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const eventName = params.get("event");

    if (eventName) {
      setSelectedEvent(eventName);
    }
  }, []);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const newErrors = {
      name: name.trim() ? "" : "Name is required",
      email: email.trim() ? "" : "Email is required",
      event: selectedEvent ? "" : "Please select an event",
    };

    setErrors(newErrors);
    setSuccess("");

    if (newErrors.name || newErrors.email || newErrors.event) {
      return;
    }

    setSuccess(`Registration successful for ${selectedEvent}!`);
  }

  return (
    <main className="px-6 py-12">
      <div className="mx-auto max-w-lg rounded-2xl bg-white p-8 shadow-lg">

        <h1 className="mb-2 text-center text-3xl font-bold text-gray-900">
          Event Registration
        </h1>

        <p className="mb-8 text-center text-gray-600">
          Register for AIUB Tech Fest 2026
        </p>

        <form onSubmit={handleSubmit}>

          {/* Name */}
          <div className="mb-5">
            <label className="mb-2 block font-semibold text-gray-700">
              Full Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              className={
                errors.name
                  ? "w-full rounded-lg border border-red-500 p-3 outline-none"
                  : "w-full rounded-lg border border-gray-300 p-3 outline-none focus:ring-2 focus:ring-blue-500"
              }
            />

            {errors.name && (
              <p className="mt-1 text-sm text-red-600">
                {errors.name}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="mb-5">
            <label className="mb-2 block font-semibold text-gray-700">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className={
                errors.email
                  ? "w-full rounded-lg border border-red-500 p-3 outline-none"
                  : "w-full rounded-lg border border-gray-300 p-3 outline-none focus:ring-2 focus:ring-blue-500"
              }
            />

            {errors.email && (
              <p className="mt-1 text-sm text-red-600">
                {errors.email}
              </p>
            )}
          </div>

          {/* Event */}
          <div className="mb-6">
            <label className="mb-2 block font-semibold text-gray-700">
              Select Event
            </label>

            <select
              value={selectedEvent}
              onChange={(e) => setSelectedEvent(e.target.value)}
              className={
                errors.event
                  ? "w-full rounded-lg border border-red-500 p-3 outline-none"
                  : "w-full rounded-lg border border-gray-300 p-3 outline-none focus:ring-2 focus:ring-blue-500"
              }
            >
              <option value="">Choose an event</option>

              {events
                .filter((event) => event.booked < event.seats)
                .map((event) => (
                  <option key={event.id} value={event.title}>
                    {event.title}
                  </option>
                ))}
            </select>

            {errors.event && (
              <p className="mt-1 text-sm text-red-600">
                {errors.event}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Submit Registration
          </button>

        </form>

        {success && (
          <div className="mt-6 rounded-lg bg-green-50 p-4 text-center font-semibold text-green-800">
            {success}
          </div>
        )}

      </div>
    </main>
  );
}

