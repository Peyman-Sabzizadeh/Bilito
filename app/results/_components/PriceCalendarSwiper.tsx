import "swiper/css";
import { useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Navigation } from "swiper/modules";
import NavigationButton from "@/_components/history/components/NavigationButton";
import PriceCalendarDay from "./PriceCalendarDay";
import type { CalendarDay } from "../_utils/calendarDates";

type PriceCalendarSwiperProps = {
  leg: "outbound" | "return";
  days: CalendarDay[];
  prices: Record<string, number | null>;
  isLoading: boolean;
};

export default function PriceCalendarSwiper({
  leg,
  days,
  prices,
  isLoading,
}: PriceCalendarSwiperProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [prevEl, setPrevEl] = useState<HTMLButtonElement | null>(null);
  const [nextEl, setNextEl] = useState<HTMLButtonElement | null>(null);

  const getHref = (date: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(leg === "outbound" ? "departureDate" : "returnDate", date);
    return `${pathname}?${params.toString()}`;
  };

  const selectedIndex = days.findIndex((day) => day.isSelected);

  return (
    <div dir="rtl" className="flex min-w-0 items-center gap-2">
      <NavigationButton type="prev" setElement={setPrevEl} variant="calendar" />
      <Swiper
        key={leg}
        modules={[Navigation, A11y]}
        slidesPerView="auto"
        spaceBetween={6}
        initialSlide={Math.max(selectedIndex - 1, 0)}
        navigation={{ prevEl, nextEl }}
        className="min-w-0 flex-1"
      >
        {days.map((day) => (
          <SwiperSlide key={day.date} className="w-26! md:w-38!">
            <PriceCalendarDay
              day={day}
              price={prices[day.date] ?? null}
              href={getHref(day.date)}
              isLoading={isLoading}
            />
          </SwiperSlide>
        ))}
      </Swiper>
      <NavigationButton type="next" setElement={setNextEl} variant="calendar" />
    </div>
  );
}
