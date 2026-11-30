"use client";

import { useState } from "react";
import useFlightResults from "../_hooks/useFlightResults";
import EditFlightSearch from "./EditFlightSearch";
import FlightSearchInfo from "./FlightSearchInfo";
import { Spinner } from "@heroui/react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function FlightResults() {
  const [isEditingSearch, setIsEditingSearch] = useState(false);

  const { outboundFlights, returnFlights, searchValues, isLoading, error } =
    useFlightResults();

  const hasOutboundFlights = outboundFlights.length > 0;
  const hasReturnFlights = returnFlights.length > 0;
  const hasFlights = hasOutboundFlights || hasReturnFlights;
  const showEditSearch = isEditingSearch || (!isLoading && !hasFlights);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-30">
        <Spinner size="xl" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 py-10">
        <p className="text-error-1 rounded-lg bg-red-100 p-2 font-medium max-md:text-sm">
          {error}
        </p>
        <Link
          href="/"
          className="bg-tint-1 hover:bg-tint-2 text-primary flex items-center gap-1 rounded-lg p-2 text-sm"
        >
          <span>برگشت به صفحه اصلی</span>
          <ChevronLeft strokeWidth={1.5} className="size-4.5" />
        </Link>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col">
      {showEditSearch ? (
        <EditFlightSearch
          searchValues={searchValues}
          onSearch={() => setIsEditingSearch(false)}
        />
      ) : (
        <FlightSearchInfo
          searchValues={searchValues}
          setIsEditingSearch={setIsEditingSearch}
        />
      )}
    </div>
  );
}
