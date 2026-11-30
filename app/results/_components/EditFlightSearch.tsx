import FlightSearchForm from "@/_components/flight/FlightSearchForm";
import { SearchValuesProps } from "../_hooks/useFlightResults";
import useSyncSearchToStore from "../_hooks/useSyncSearchToStore";

type EditFlightSearchProps = {
  searchValues: SearchValuesProps;
  onSearch: () => void;
};

export default function EditFlightSearch({
  searchValues,
  onSearch,
}: EditFlightSearchProps) {
  useSyncSearchToStore(searchValues);
  return <FlightSearchForm onSearch={onSearch} />;
}
