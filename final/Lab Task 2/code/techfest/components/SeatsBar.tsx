
type Props = {
  booked: number;
  seats: number;
};

export default function SeatsBar({ booked, seats }: Props) {
  const percentage = (booked / seats) * 100;

  const isFull = booked >= seats;

  return (
    <div className="mt-4">
      <div className="mb-2 flex justify-between text-sm text-gray-600">
        <span>Seats booked</span>

        <span>
          {booked}/{seats}
        </span>
      </div>

      <div className="h-2 w-full rounded-full bg-gray-200">
        <div
          className={
            isFull
              ? "h-2 rounded-full bg-red-500"
              : "h-2 rounded-full bg-blue-600"
          }
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}
