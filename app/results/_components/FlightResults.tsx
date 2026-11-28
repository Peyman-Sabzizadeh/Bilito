"use client";

import useFlightResults from "../_hooks/useFlightResults";
import EditFlightSearch from "./EditFlightSearch";
import FlightSearchInfo from "./FlightSearchInfo";

export default function FlightResults() {
  const { outboundFlights, returnFlights, isLoading, error } =
    useFlightResults();
  const hasFlights = outboundFlights.length !== 0;
  return (
    <div className="flex flex-col items-center">
      <FlightSearchInfo />
      <EditFlightSearch />
    </div>
  );
}
