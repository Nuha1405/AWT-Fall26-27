
import Link from "next/link";
import CategoryBadge from "./CategoryBadge";
import SeatsBar from "./SeatsBar";

type Event = {
  id: number;
  title: string;
  category: string;
  date: string;
  venue: string;
  seats: number;
  booked: number;
};

type Props = {
  event: Event;
};

export default function EventCard({ event }: Props) {
  const isFull = event.booked >= event.seats;

  return (
    <div className="rounded-xl border bg-white p-5 shadow transition hover:shadow-xl">

      <div className="mb-4">
        <CategoryBadge category={event.category} />
      </div>

      <h2 className="mb-3 text-xl font-bold text-gray-900">
        {event.title}
      </h2>

      <p className="text-sm text-gray-600">
        Date: {event.date}
      </p>

      <p className="mt-1 text-sm text-gray-600">
        Venue: {event.venue}
      </p>

      <SeatsBar booked={event.booked} seats={event.seats} />

      <Link
        href={`/techfest/register?event=${encodeURIComponent(event.title)}`}
        className={
          isFull
            ? "pointer-events-none mt-5 block cursor-not-allowed rounded-lg bg-gray-300 px-4 py-2 text-center font-semibold text-white"
            : "mt-5 block rounded-lg bg-blue-600 px-4 py-2 text-center font-semibold text-white hover:bg-blue-700"
        }
        aria-disabled={isFull}
        tabIndex={isFull ? -1 : undefined}
      >
        {isFull ? "Sold out" : "Book Now"}
      </Link>

    </div>
  );
}
