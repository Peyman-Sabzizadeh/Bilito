import { useEffect } from "react";
import { parseDate } from "@internationalized/date";
import { useFlightSearch } from "@/_store/flightSearchStore";
import { SearchValuesProps } from "./useFlightResults";

export default function useSyncSearchToStore(searchValues: SearchValuesProps) {
  useEffect(() => {
    const store = useFlightSearch.getState();
    const { departureDate, returnDate, adult, child, infant } = searchValues;

    const start = departureDate ? parseDate(departureDate) : null;
    const end = returnDate ? parseDate(returnDate) : null;

    store.setFlightType(searchValues.flightType);
    store.setTripType(searchValues.tripType);
    store.setOrigin(searchValues.from);
    store.setDestination(searchValues.to);
    store.setDepartureDate(start);
    store.setRangeDate(start && end ? { start, end } : null);
    store.setPassengers({
      adult,
      ...(child > 0 && { child }),
      ...(infant > 0 && { infant }),
    });
    store.setCabinClass(searchValues.cabinClass);
  }, [searchValues]);
}
