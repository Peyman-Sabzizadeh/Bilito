import { useState } from "react";
import { Popover } from "@heroui/react";
import { CalendarDaysIcon, ChevronDown } from "lucide-react";
import PriceCalendarSwiper from "./PriceCalendarSwiper";
import usePriceCalendar from "../_hooks/usePriceCalendar";
import type { SearchValuesProps } from "../_hooks/useFlightResults";
import { getCalendarDays } from "../_utils/calendarDates";

type PriceCalendarProps = {
  leg: "outbound" | "return";
  searchValues: SearchValuesProps;
};

export default function PriceCalendar({
  leg,
  searchValues,
}: PriceCalendarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const days = getCalendarDays(
    leg,
    searchValues.departureDate,
    searchValues.returnDate,
  );
  const { prices, isLoading } = usePriceCalendar(
    days.map((day) => day.date),
    leg,
    searchValues,
  );

  if (days.length === 0) return null;

  const swiper = (
    <PriceCalendarSwiper
      leg={leg}
      days={days}
      prices={prices}
      isLoading={isLoading}
    />
  );

  return (
    <div className="col-span-2 row-start-2 min-w-0 md:col-span-1 md:col-start-1 md:row-start-1">
      <div className="md:hidden">{swiper}</div>
      <div className="max-md:hidden">
        <Popover isOpen={isOpen} onOpenChange={setIsOpen}>
          <Popover.Trigger
            className={`${isOpen ? "text-primary border-primary" : "text-gray-8 border-gray-3"} flex w-full cursor-pointer items-center justify-between rounded-lg border px-4 py-2 text-sm font-medium`}
          >
            <span className="flex items-center gap-2">
              <CalendarDaysIcon className="size-4.5" />
              تقویم قیمتی
            </span>
            <ChevronDown
              className={`size-4.5 transition-transform ${isOpen ? "rotate-180" : ""}`}
            />
          </Popover.Trigger>
          <Popover.Content
            placement="bottom"
            className="w-(--trigger-width) max-w-none rounded-lg"
          >
            <Popover.Dialog aria-label="تقویم قیمتی" className="p-2">
              {swiper}
            </Popover.Dialog>
          </Popover.Content>
        </Popover>
      </div>
    </div>
  );
}
