import Image from "next/image";
import { FlightSearchItem } from "../_hooks/useFlightResults";
import { Briefcase, Plane, Timer } from "lucide-react";
import useCabinClassLabel from "../_hooks/useCabinClassLabel";
import { formatFullDate, formatShortDate } from "../_utils/formatDate";

type FlightCardProps = {
  flight: FlightSearchItem;
  totalPassengers: number;
  totalPrice: number;
  selectLabel: string;
  onSelect: () => void;
  isSelected: boolean;
};

export default function FlightCard({
  flight,
  totalPassengers,
  totalPrice,
  selectLabel,
  onSelect,
  isSelected,
}: FlightCardProps) {
  const formatTime = (time: string) => time.split(":").slice(0, 2).join(":");
  const formatDuration = (minutes: number) => {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  };
  const cabinClassLabel = useCabinClassLabel(flight.cabin_class ?? "—");

  return (
    <li
      className={`${isSelected ? "border-success-1 bg-success-2" : "border-gray-4"} flex h-fit flex-col gap-5 rounded-lg border p-4 md:p-6`}
    >
      <div className="flex items-center gap-2 *:rounded-sm *:px-2 *:py-0.5 *:text-xs *:font-medium">
        <span
          className={`${flight.available_seats <= 10 ? "text-error bg-red-100" : "text-primary bg-tint-1"}`}
        >
          {flight.available_seats} صندلی باقی مانده
        </span>
        <span className="text-primary bg-tint-1">{cabinClassLabel}</span>
        <span className="text-gray-8 font-semibold! md:hidden">
          {formatShortDate(flight.flight_date)}
        </span>
        <span className="text-gray-8 font-semibold! max-md:hidden">
          {formatFullDate(flight.flight_date)}
        </span>
        <span className="text-gray-7 border-gray-3 ms-auto inline-flex items-center gap-1 border font-mono tracking-wider">
          <span dir="ltr">{flight.flight_code}</span>
          <Plane className="size-3.5" aria-hidden />
        </span>
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3 md:w-110 md:gap-5">
          <div className="flex flex-col items-center gap-1 md:gap-2">
            <Image
              alt={flight.airline.name}
              src={flight.airline.logo_url ?? "/airline-placeholder.webp"}
              className="rounded-lg"
              width={32}
              height={32}
            />
            <span className="text-gray-6 max-w-20 text-left text-[10px] md:max-w-30 md:text-xs">
              {flight.airline.name_en}
            </span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="text-gray-8 font-semibold">
              {formatTime(flight.departure_time)}
            </span>
            <span className="text-gray-7 text-xs md:text-sm">
              {flight.origin_airport.city.name} (
              {flight.origin_airport.iata_code})
            </span>
          </div>
          <div className="text-gray-5 flex flex-1 flex-col items-center gap-4">
            <div className="flex items-center gap-1 text-sm">
              <Timer className="size-4" />
              <span>{formatDuration(flight.duration_minutes)}</span>
            </div>
            <div className="relative flex w-full items-center">
              <div className="border-gray-3 w-full border-t-2 border-dashed" />
              <Plane className="fill-primary absolute left-1/2 size-7 -translate-x-1/2 -rotate-135 stroke-none px-0.5" />
            </div>
            <div className="flex items-center gap-1 text-left text-sm">
              <Briefcase className="size-4" />
              <span>kg</span>
              <span>{flight.baggage_kg}</span>
            </div>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="text-gray-8 font-semibold">
              {formatTime(flight.arrival_time)}
            </span>
            <span className="text-gray-7 text-xs md:text-sm">
              {flight.destination_airport.city.name} (
              {flight.destination_airport.iata_code})
            </span>
          </div>
        </div>
        <div className="flex gap-3 max-md:flex-col md:gap-5 md:self-end">
          <div className="flex flex-col">
            <span className="text-primary font-medium">
              {totalPrice.toLocaleString("fa-IR")} تومان
            </span>
            <span className="text-muted text-xs text-wrap wrap-break-word">
              {totalPassengers} مسافر
            </span>
          </div>
          <button
            onClick={onSelect}
            disabled={isSelected}
            className={`${isSelected ? "bg-success" : "bg-primary hover:bg-shade-1 cursor-pointer"} rounded-lg py-2 text-sm text-white max-md:w-full max-md:font-light md:w-40`}
          >
            {isSelected ? "انتخاب شد" : selectLabel}
          </button>
        </div>
      </div>
    </li>
  );
}
