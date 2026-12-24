"use client";

import type { City } from "@/_hooks/useCities";
import { useFlightSearch } from "@/_store/flightSearchStore";
import { Tabs } from "@heroui/react";
import { Plane } from "lucide-react";

type FlightTypeProps = {
  cities: City[];
};

export default function FlightType({ cities }: FlightTypeProps) {
  const flightType = useFlightSearch((state) => state.flightType);
  const setFlightType = useFlightSearch((state) => state.setFlightType);
  const setOrigin = useFlightSearch((state) => state.setOrigin);
  const setDestination = useFlightSearch((state) => state.setDestination);

  const handleFlightTypeChange = (value: string | number) => {
    const nextFlightType = value as typeof flightType;
    if (nextFlightType === flightType) return;
    if (nextFlightType === "domestic") {
      const { origin, destination } = useFlightSearch.getState();
      const originCity = cities.find((city) => city.name === origin);
      const destinationCity = cities.find((city) => city.name === destination);
      if (origin && originCity?.country !== "ایران") {
        setOrigin(null);
      }
      if (destination && destinationCity?.country !== "ایران") {
        setDestination(null);
      }
    }

    setFlightType(nextFlightType);
  };

  return (
    <Tabs
      variant="secondary"
      selectedKey={flightType}
      onSelectionChange={handleFlightTypeChange}
    >
      <Tabs.ListContainer>
        <Tabs.List className="*:aria-selected:text-primary *:p-0 *:text-nowrap *:aria-selected:font-bold md:space-x-10 *:md:w-fit">
          <Tabs.Tab id="international">
            <Plane className="ml-2 hidden -rotate-44 md:block" size={18} />
            پرواز خارجی
            <Tabs.Indicator className="bg-primary rounded-lg" />
          </Tabs.Tab>
          <Tabs.Tab id="domestic">
            <Plane className="ml-2 hidden -rotate-44 md:block" size={18} />
            پرواز داخلی
            <Tabs.Indicator className="bg-primary rounded-lg" />
          </Tabs.Tab>
        </Tabs.List>
      </Tabs.ListContainer>
    </Tabs>
  );
}
