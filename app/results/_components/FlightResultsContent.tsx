import type { FlightSortOrder } from "../_types/flightSortOrder";
import type useFlightResults from "../_hooks/useFlightResults";
import type { FlightSearchItem } from "../_hooks/useFlightResults";
import { useState } from "react";
import { Spinner } from "@heroui/react";
import EditFlightSearch from "./EditFlightSearch";
import FlightSearchInfo from "./FlightSearchInfo";
import FlightFilters from "./FlightFilters";
import FlightCard from "./FlightCard";
import FlightLegTab from "./FlightLegTab";
import FlightSelectionAction from "./FlightSelectionAction";
import FlightSortSelect from "./FlightSortSelect";

type FlightResultsContentProps = ReturnType<typeof useFlightResults>;

export default function FlightResultsContent({
  outboundFlights,
  returnFlights,
  searchValues,
  isLoading,
  error,
}: FlightResultsContentProps) {
  const [sortOrder, setSortOrder] = useState<FlightSortOrder>("recommended");
  const { tripType, adult, child, infant } = searchValues;
  const totalPassengers = adult + child + infant;
  const [isEditingSearch, setIsEditingSearch] = useState(false);

  const [activeLeg, setActiveLeg] = useState<"outbound" | "return">("outbound");
  const [selectedOutbound, setSelectedOutbound] =
    useState<FlightSearchItem | null>(null);
  const [selectedReturn, setSelectedReturn] = useState<FlightSearchItem | null>(
    null,
  );
  const currentFlights =
    activeLeg === "outbound" ? outboundFlights : returnFlights;

  const handleOutboundSelect = (flight: FlightSearchItem) => {
    setSelectedOutbound(flight);
    setSelectedReturn(null);
    if (tripType === "round-trip") {
      setActiveLeg("return");
    }
  };

  const handleReturnSelect = (flight: FlightSearchItem) => {
    setSelectedReturn(flight);
  };

  const isSelectionComplete =
    tripType === "round-trip"
      ? selectedOutbound !== null && selectedReturn !== null
      : selectedOutbound !== null;

  const hasOutboundFlights = outboundFlights.length > 0;
  const hasReturnFlights = returnFlights.length > 0;
  const hasFlights = hasOutboundFlights || hasReturnFlights;
  const showEditSearch = isEditingSearch || (!isLoading && !hasFlights);

  const calcTotalPrice = (
    flight: FlightSearchItem,
    adult: number,
    child: number,
    infant: number,
  ) =>
    adult * flight.adult_price_toman +
    child * flight.child_price_toman +
    infant * flight.infant_price_toman;

  const sortedFlights =
    sortOrder === "recommended"
      ? currentFlights
      : currentFlights.toSorted((a, b) => {
          const diff =
            calcTotalPrice(a, adult, child, infant) -
            calcTotalPrice(b, adult, child, infant);

          return sortOrder === "cheapest" ? diff : -diff;
        });

  const isRoundTrip = tripType === "round-trip";

  const outboundPrice = selectedOutbound
    ? calcTotalPrice(selectedOutbound, adult, child, infant)
    : 0;

  const returnPrice =
    isRoundTrip && selectedReturn
      ? calcTotalPrice(selectedReturn, adult, child, infant)
      : 0;

  const totalPrice = outboundPrice + returnPrice;

  const handleContinue = () => {
    console.log({ selectedOutbound, selectedReturn, totalPrice });
  };

  const selectLabel = !isRoundTrip
    ? "انتخاب پرواز"
    : activeLeg === "outbound"
      ? "انتخاب پرواز رفت"
      : "انتخاب پرواز برگشت";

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
            <FlightSortSelect
              sortOrder={sortOrder}
              setSortOrder={setSortOrder}
            />
            <div className="col-span-2 row-start-2 rounded-lg border px-4 py-2 md:col-span-1 md:col-start-1 md:row-start-1">
              تقویم قیمتی
            </div>
          </div>
          <div className="flex flex-col gap-4 md:gap-6">
            {tripType === "round-trip" && (
              <div className="flex gap-2 text-xs max-md:justify-between md:gap-4 md:text-sm">
                <FlightLegTab
                  leg="outbound"
                  flight={selectedOutbound}
                  isActive={activeLeg === "outbound"}
                  onClick={() => setActiveLeg("outbound")}
                />
                <FlightLegTab
                  leg="return"
                  flight={selectedReturn}
                  disabled={!selectedOutbound}
                  isActive={activeLeg === "return"}
                  onClick={() => setActiveLeg("return")}
                />
              </div>
            )}

            <ul className="flex flex-col gap-4 md:gap-6">
              {sortedFlights.map((flight) => (
                <FlightCard
                  key={flight.id}
                  flight={flight}
                  totalPassengers={totalPassengers}
                  totalPrice={calcTotalPrice(flight, adult, child, infant)}
                  selectLabel={selectLabel}
                  onSelect={() =>
                    activeLeg === "outbound"
                      ? handleOutboundSelect(flight)
                      : handleReturnSelect(flight)
                  }
                  isSelected={
                    activeLeg === "outbound"
                      ? selectedOutbound?.id === flight.id
                      : selectedReturn?.id === flight.id
                  }
                />
              ))}
            </ul>
          </div>
        </main>
      </div>
      <FlightSelectionAction
        totalPrice={totalPrice}
        totalPassengers={totalPassengers}
        isVisible={isSelectionComplete}
        onContinue={handleContinue}
      />
    </div>
  );
}
