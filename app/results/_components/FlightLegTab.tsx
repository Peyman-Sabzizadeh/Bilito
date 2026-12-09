import { Plane } from "lucide-react";
import type { FlightSearchItem } from "../_hooks/useFlightResults";

type FlightLegTabProps = {
  leg: "outbound" | "return";
  flight: FlightSearchItem | null;
  disabled?: boolean;
  isActive: boolean;
  onClick: () => void;
};

export default function FlightLegTab({
  leg,
  flight,
  disabled,
  isActive,
  onClick,
}: FlightLegTabProps) {
  const title = leg === "outbound" ? "پرواز رفت" : "پرواز برگشت";

  const formatter = new Intl.DateTimeFormat("fa-IR-u-nu-latn", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  });
  const formatDate = (date?: string | null) => {
    const parsed = new Date(date ?? "");
    return Number.isNaN(parsed.getTime()) ? "—" : formatter.format(parsed);
  };

  const stateClass = isActive
    ? "border-primary bg-tint-1 ring-primary ring-0.5"
    : flight
      ? "border-tint-4 bg-gray-1"
      : "bg-gray-1";

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`${stateClass} flex flex-col items-center gap-2 rounded-lg border p-2 hover:cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 max-md:w-full`}
    >
      <span className="flex w-full justify-between">
        <span className="text-gray-8 font-semibold">{title}</span>
        <span className={!flight ? "hidden" : "font-medium"}>
          {formatDate(flight?.flight_date)}
        </span>
      </span>
      {!flight ? (
        <span className="text-gray-7">انتخاب نشده</span>
      ) : (
        <span className="text-gray-7 flex items-center gap-2">
          <span>
            {flight?.origin_airport.city.name} (
            {flight?.origin_airport.iata_code})
          </span>
          <Plane className="fill-primary size-5 -rotate-135 stroke-none" />
          <span>
            {flight?.destination_airport.city.name} (
            {flight?.destination_airport.iata_code})
          </span>
        </span>
      )}
    </button>
  );
}
