import Link from "next/link";
import { formatFullDate, formatShortDate } from "../_utils/formatDate";
import type { CalendarDay } from "../_utils/calendarDates";
import { Skeleton } from "@heroui/react";

type PriceCalendarDayProps = {
  day: CalendarDay;
  price: number | null;
  href: string;
  isLoading: boolean;
};

export default function PriceCalendarDay({
  day,
  price,
  href,
  isLoading,
}: PriceCalendarDayProps) {
  const isUnavailable = !day.isDisabled && !isLoading && price === null;

  const stateClass = day.isSelected
    ? "border-primary bg-tint-1"
    : day.isDisabled
      ? "border-gray-3 opacity-50"
      : isUnavailable
        ? "border-gray-3 bg-gray-1 border-dashed"
        : "border-gray-3 hover:border-primary transition-colors";

  const className = `${stateClass} flex flex-col items-center gap-1 rounded-lg border px-4 py-2 text-xs whitespace-nowrap select-none md:text-sm`;

  const priceText = day.isDisabled
    ? "—"
    : price === null
      ? "ناموجود"
      : `${price.toLocaleString("fa-IR")} تومان`;

  const content = (
    <>
      <span className="text-gray-7 text-xs font-semibold">
        <span className="md:hidden">{formatShortDate(day.date)}</span>
        <span className="max-md:hidden">{formatFullDate(day.date)}</span>
      </span>
      {isLoading && !day.isDisabled ? (
        <Skeleton className="h-4 w-16 rounded md:h-5 md:w-20" />
      ) : (
        <span
          className={`${day.isSelected ? "text-primary" : "text-gray-8"} font-medium`}
        >
          {priceText}
        </span>
      )}
    </>
  );

  if (day.isDisabled || isUnavailable) {
    return (
      <div
        title={
          day.isDisabled ? "امکان انتخاب این تاریخ نیست" : "پروازی موجود نیست"
        }
        aria-disabled="true"
        aria-current={day.isSelected ? "date" : undefined}
        className={`${className} cursor-not-allowed`}
      >
        {content}
      </div>
    );
  }

  return (
    <Link
      href={href}
      scroll={false}
      draggable={false}
      aria-current={day.isSelected ? "date" : undefined}
      className={className}
    >
      {content}
    </Link>
  );
}
