import type { FlightSortOrder } from "../_types/flightSortOrder";
import { ListBox, Select } from "@heroui/react";
import { flightSortItems } from "../_data/flightSortItems";

type FlightSortSelectProps = {
  sortOrder: FlightSortOrder;
  setSortOrder: React.Dispatch<React.SetStateAction<FlightSortOrder>>;
};

export default function FlightSortSelect({
  sortOrder,
  setSortOrder,
}: FlightSortSelectProps) {
  return (
    <Select
      aria-label="مرتب سازی پروازها"
      className="col-start-2 row-start-1 min-w-30 md:w-35"
      value={sortOrder}
      onChange={(value) => {
        if (value !== null) setSortOrder(value as FlightSortOrder);
      }}
    >
      <Select.Trigger className="*:text-gray-7 border-gray-4 flex items-center rounded-xl border shadow-none *:text-xs *:font-medium md:rounded-lg *:md:text-sm">
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover className="rounded-xl">
        <ListBox className="text-gray-7 *:min-h-0 *:rounded-lg *:text-xs *:font-medium *:md:text-sm">
          {flightSortItems.map((item) => (
            <ListBox.Item
              key={item.value}
              id={item.value}
              textValue={item.label}
            >
              {item.label}
              <ListBox.ItemIndicator />
            </ListBox.Item>
          ))}
        </ListBox>
      </Select.Popover>
    </Select>
  );
}
