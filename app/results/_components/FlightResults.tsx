"use client";

import { useState } from "react";
import useFlightResults from "../_hooks/useFlightResults";
import EditFlightSearch from "./EditFlightSearch";
import FlightSearchInfo from "./FlightSearchInfo";

export default function FlightResults() {
  const [isEditingSearch, setIsEditingSearch] = useState(false);

  const { outboundFlights, returnFlights, searchValues, isLoading, error } =
    useFlightResults();

  const hasOutboundFlights = outboundFlights.length !== 0;
  const hasReturnFlights = returnFlights.length !== 0;
  const hasNoFlights = !hasOutboundFlights && !hasReturnFlights;

  if (!isLoading && hasNoFlights) {
    setIsEditingSearch(true);
  }

  // Temporary
  console.log("Error: ", error);

  return (
    <div className="flex w-full flex-col">
      {isEditingSearch ? (
        <EditFlightSearch />
      ) : (
        <FlightSearchInfo
          searchValues={searchValues}
          setIsEditingSearch={setIsEditingSearch}
        />
      )}
    </div>
  );
}
