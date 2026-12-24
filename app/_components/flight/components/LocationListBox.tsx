import type { City } from "@/_hooks/useCities";
import { useFlightSearch } from "@/_store/flightSearchStore";
import {
  Description,
  Label,
  ListBox,
  ListBoxItem,
  ListBoxItemIndicator,
} from "@heroui/react";

type LocationListBoxProps = {
  cities: City[];
};

export default function LocationListBox({ cities }: LocationListBoxProps) {
  const flightType = useFlightSearch((state) => state.flightType);

  const filteredCities =
    flightType === "domestic"
      ? cities.filter((city) => city.country === "ایران")
      : cities;

  return (
    <ListBox>
      {filteredCities.map((city) => (
        <ListBoxItem
          key={city.id}
          id={city.name}
          textValue={city.name}
          aria-label={city.name}
        >
          <div className="flex flex-col *:whitespace-nowrap">
            <Label>{city.name}</Label>
            <Description>{city.country}</Description>
          </div>
          <ListBoxItemIndicator />
        </ListBoxItem>
      ))}
    </ListBox>
  );
}
