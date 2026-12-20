import type { FlightFiltersState } from "./flightFiltersState";

export type FlightFiltersProps = {
  disabled: boolean;
  activeFilterState: {
    price: boolean;
    time: boolean;
    airlines: boolean;
  };
  isFiltered: boolean;
  resultsCount: number;
  filters: FlightFiltersState;
  initialFilters: FlightFiltersState;
  setFilters: React.Dispatch<React.SetStateAction<FlightFiltersState | null>>;
};
