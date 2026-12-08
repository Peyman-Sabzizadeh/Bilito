"use client";

import useFlightResults from "../_hooks/useFlightResults";
import FlightResultsContent from "./FlightResultsContent";

export default function FlightResults() {
  const flightResults = useFlightResults();

  return (
    <FlightResultsContent
      key={JSON.stringify(flightResults.searchValues)}
      {...flightResults}
    />
  );
}
