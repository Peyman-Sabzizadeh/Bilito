import { useEffect } from "react";
import { useCabinClasses } from "@/_store/cabinClassStore";

export default function useCabinClassLabel(cabinClass: string) {
  const fetchCabinClasses = useCabinClasses((state) => state.fetchCabinClasses);
  const cabinClasses = useCabinClasses((state) => state.cabinClasses);

  useEffect(() => {
    fetchCabinClasses();
  }, [fetchCabinClasses]);

  const cabinClassLabel = cabinClasses.find(
    (item) => item.value === cabinClass,
  )?.class;

  return cabinClassLabel;
}
