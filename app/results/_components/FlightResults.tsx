"use client";

import { useState } from "react";
import useFlightResults from "../_hooks/useFlightResults";
import EditFlightSearch from "./EditFlightSearch";
import FlightSearchInfo from "./FlightSearchInfo";
import { Spinner } from "@heroui/react";
import FlightFilters from "./FlightFilters";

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

  return (
    <div className="flex flex-col">
      {showEditSearch ? (
        <EditFlightSearch
          searchValues={searchValues}
          onSearch={() => setIsEditingSearch(false)}
        />
      ) : (
        <FlightSearchInfo
          searchValues={searchValues}
          error={error}
          setIsEditingSearch={setIsEditingSearch}
        />
      )}
      <div className="py-4 md:flex md:gap-6 md:py-8">
        <aside className="max-md:hidden md:sticky md:top-4 md:max-h-[calc(100vh-2rem)] md:self-start">
          <FlightFilters />
        </aside>
        <main className="flex min-w-0 flex-1 flex-col gap-6">
          <div className="grid grid-cols-[1fr_auto] items-center gap-4">
            <button className="col-start-1 row-start-1 justify-self-start rounded-lg border px-4 py-2 md:hidden">
              فیلترها
            </button>
            <div className="col-start-2 row-start-1 rounded-lg border px-4 py-2">
              مرتب‌سازی
            </div>
            <div className="col-span-2 row-start-2 rounded-lg border px-4 py-2 md:col-span-1 md:col-start-1 md:row-start-1">
              تقویم قیمتی
            </div>
          </div>
          <ul className="flex flex-col gap-4 md:gap-6">
            <li className="h-28 rounded-lg border border-sky-500 p-4">پرواز</li>
            <li className="h-28 rounded-lg border border-sky-500 p-4">پرواز</li>
            <li className="h-28 rounded-lg border border-sky-500 p-4">پرواز</li>
          </ul>
        </main>
      </div>
    </div>
  );
}
