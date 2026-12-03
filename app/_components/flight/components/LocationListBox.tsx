import useCities from "@/_hooks/useCities";
import { useFlightSearch } from "@/_store/flightSearchStore";
import {
  Description,
  Label,
  ListBox,
  ListBoxItem,
  ListBoxItemIndicator,
} from "@heroui/react";

type LocationListBoxProps = {
  location: "مبدا" | "مقصد";
};

export default function LocationListBox({ location }: LocationListBoxProps) {
  const { cities } = useCities();
  const flightType = useFlightSearch((state) => state.flightType);

  const filteredCities =
    location === "مقصد" && flightType === "international"
      ? cities
      : cities.filter((city) => city.country === "ایران");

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
