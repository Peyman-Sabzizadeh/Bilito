import type { FlightSortOrder } from "../_types/flightSortOrder";
import type useFlightResults from "../_hooks/useFlightResults";
import type { FlightSearchItem } from "../_hooks/useFlightResults";
import type { FlightFiltersState } from "../_types/flightFiltersState";
import EditFlightSearch from "./EditFlightSearch";
import FlightSearchInfo from "./FlightSearchInfo";
import FlightFilters from "./FlightFilters";
import FlightCard from "./FlightCard";
import FlightLegTab from "./FlightLegTab";
import FlightSelectionAction from "./FlightSelectionAction";
import FlightSortSelect from "./FlightSortSelect";
import FilteredEmpty from "./FilteredEmpty";
import MobileFlightFilters from "./MobileFlightFilters";
import NoFlights from "./NoFlights";
import PriceCalendar from "./PriceCalendar";
import useBookingNavigation from "../_hooks/useBookingNavigation";
import { useMemo, useState } from "react";
import { Spinner, toast } from "@heroui/react";
import { toMinutes } from "../_utils/time";
import { calcTotalPrice } from "../_utils/flight";
import { useAuth } from "@/_providers/AuthProvider";
import { useAuthModal } from "@/_store/authModalStore";

type FlightResultsContentProps = ReturnType<typeof useFlightResults>;

export default function FlightResultsContent({
  outboundFlights,
  returnFlights,
  searchValues,
  isLoading,
  error,
}: FlightResultsContentProps) {
  const { isAuthenticated } = useAuth();
  const { onOpenChange } = useAuthModal();
  const { navigateToBooking } = useBookingNavigation();

  const [isNavigating, setIsNavigating] = useState(false);

  const [activeLeg, setActiveLeg] = useState<"outbound" | "return">("outbound");
  const currentFlights =
    activeLeg === "outbound" ? outboundFlights : returnFlights;
  const { tripType, adult, child, infant } = searchValues;

  const initialFilters = useMemo<FlightFiltersState>(() => {
    const prices = currentFlights.map((flight) =>
      calcTotalPrice(flight, adult, child, infant),
    );

    const departureTimes = currentFlights.map((flight) =>
      toMinutes(flight.departure_time),
    );

    const airlines = [
      ...new Set(
        currentFlights
          .map((flight) => flight.airline?.name_en)
          .filter((name): name is string => Boolean(name)),
      ),
    ];

    return {
      priceRange: prices.length
        ? [
            Math.floor(Math.min(...prices) / 1_000_000) * 1_000_000,
            Math.ceil(Math.max(...prices) / 1_000_000) * 1_000_000,
          ]
        : [0, 0],

      departureTimeRange: departureTimes.length
        ? [
            Math.floor(Math.min(...departureTimes) / 30) * 30,
            Math.ceil(Math.max(...departureTimes) / 30) * 30,
          ]
        : [0, 1440],

      airlines,
    };
  }, [currentFlights, adult, child, infant]);

  const [filters, setFilters] = useState<FlightFiltersState | null>(null);
  const activeFilters = filters ?? { ...initialFilters, airlines: [] };

  const changeLeg = (leg: "outbound" | "return") => {
    setActiveLeg(leg);
    setFilters(null);
  };
  const [sortOrder, setSortOrder] = useState<FlightSortOrder>("recommended");
  const totalPassengers = adult + child + infant;
  const [isEditingSearch, setIsEditingSearch] = useState(false);

  const [selectedOutbound, setSelectedOutbound] =
    useState<FlightSearchItem | null>(null);
  const [selectedReturn, setSelectedReturn] = useState<FlightSearchItem | null>(
    null,
  );

  const handleOutboundSelect = (flight: FlightSearchItem) => {
    setSelectedOutbound(flight);
    if (tripType === "round-trip" && !selectedReturn) {
      changeLeg("return");
    }
  };

  const handleReturnSelect = (flight: FlightSearchItem) => {
    setSelectedReturn(flight);
    if (tripType === "round-trip" && !selectedOutbound) {
      changeLeg("outbound");
    }
  };

  const isSelectionComplete =
    tripType === "round-trip"
      ? selectedOutbound !== null && selectedReturn !== null
      : selectedOutbound !== null;

  const emptyMessage =
    error ||
    (activeLeg === "outbound"
      ? `در این تاریخ پروازی برای ${searchValues.from} به ${searchValues.to} یافت نشد.`
      : `در این تاریخ پروازی برای ${searchValues.to} به ${searchValues.from} یافت نشد.`);

  const [minPrice, maxPrice] = activeFilters.priceRange;
  const [minTime, maxTime] = activeFilters.departureTimeRange;

  const filteredFlights = currentFlights.filter((flight) => {
    const price = calcTotalPrice(flight, adult, child, infant);
    const departure = toMinutes(flight.departure_time);

    const matchesPrice = price >= minPrice && price <= maxPrice;
    const matchesTime = departure >= minTime && departure <= maxTime;
    const matchesAirline =
      activeFilters.airlines.length === 0 ||
      activeFilters.airlines.includes(flight.airline?.name_en ?? "");

    return matchesPrice && matchesTime && matchesAirline;
  });

  const visibleFlights =
    sortOrder === "recommended"
      ? filteredFlights
      : filteredFlights.toSorted((a, b) => {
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
    if (!selectedOutbound) return;

    if (isRoundTrip && !selectedReturn) {
      return;
    }

    if (!isAuthenticated) {
      toast.info("برای ادامه ابتدا وارد حساب کاربری خود شوید.");
      onOpenChange(true);
      return;
    }

    setIsNavigating(true);

    navigateToBooking({
      outboundId: selectedOutbound.id,
      returnId: isRoundTrip ? selectedReturn?.id : undefined,
      adult: searchValues.adult,
      child: searchValues.child,
      infant: searchValues.infant,
    });
  };

  const selectLabel = !isRoundTrip
    ? "انتخاب پرواز"
    : activeLeg === "outbound"
      ? "انتخاب پرواز رفت"
      : "انتخاب پرواز برگشت";

  const [initialMinPrice, initialMaxPrice] = initialFilters.priceRange;
  const [initialMinTime, initialMaxTime] = initialFilters.departureTimeRange;

  const activeFilterState = {
    price:
      activeFilters.priceRange[0] !== initialMinPrice ||
      activeFilters.priceRange[1] !== initialMaxPrice,
    time:
      activeFilters.departureTimeRange[0] !== initialMinTime ||
      activeFilters.departureTimeRange[1] !== initialMaxTime,
    airlines: activeFilters.airlines.length > 0,
  };
  const isFiltered = Object.values(activeFilterState).some(Boolean);

  const filterProps = {
    disabled: currentFlights.length <= 1,
    activeFilterState,
    isFiltered,
    resultsCount: visibleFlights.length,
    filters: activeFilters,
    initialFilters,
    setFilters,
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-30">
        <Spinner size="xl" />
      </div>
    );
  }
  return (
    <div className="flex flex-col">
      {isEditingSearch ? (
        <EditFlightSearch
          searchValues={searchValues}
          onSearch={() => setIsEditingSearch(false)}
        />
      ) : (
        <>
          <FlightSearchInfo
            searchValues={searchValues}
            isOutboundEmpty={!error && outboundFlights.length === 0}
            isReturnEmpty={!error && returnFlights.length === 0}
            setIsEditingSearch={setIsEditingSearch}
          />
          <div className="py-4 md:flex md:gap-6 md:py-8">
            <aside className="max-md:hidden md:sticky md:top-4 md:max-h-[calc(100vh-2rem)] md:self-start">
              <FlightFilters {...filterProps} />
            </aside>
            <main className="flex min-w-0 flex-1 flex-col gap-6">
              <div className="grid grid-cols-[1fr_auto] items-center gap-4">
                <MobileFlightFilters {...filterProps} />
                <FlightSortSelect
                  sortOrder={sortOrder}
                  setSortOrder={setSortOrder}
                />
                <PriceCalendar leg={activeLeg} searchValues={searchValues} />
              </div>
              <div className="flex flex-col gap-4 md:gap-6">
                {tripType === "round-trip" && (
                  <div className="flex gap-2 text-xs max-md:justify-between md:gap-4 md:text-sm">
                    <FlightLegTab
                      leg="outbound"
                      flight={selectedOutbound}
                      isActive={activeLeg === "outbound"}
                      onClick={() => changeLeg("outbound")}
                    />
                    <FlightLegTab
                      leg="return"
                      flight={selectedReturn}
                      isActive={activeLeg === "return"}
                      onClick={() => changeLeg("return")}
                    />
                  </div>
                )}
                {currentFlights.length === 0 ? (
                  <NoFlights message={emptyMessage} />
                ) : visibleFlights.length === 0 ? (
                  <FilteredEmpty onClearFilters={() => setFilters(null)} />
                ) : (
                  <ul className="flex flex-col gap-4 md:gap-6">
                    {visibleFlights.map((flight) => (
                      <FlightCard
                        key={flight.id}
                        flight={flight}
                        totalPassengers={totalPassengers}
                        totalPrice={calcTotalPrice(
                          flight,
                          adult,
                          child,
                          infant,
                        )}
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
                )}
              </div>
            </main>
          </div>
        </>
      )}
      {!isEditingSearch && (
        <FlightSelectionAction
          totalPrice={totalPrice}
          totalPassengers={totalPassengers}
          isVisible={isSelectionComplete}
          onContinue={handleContinue}
          isLoading={isNavigating}
        />
      )}
    </div>
  );
}
