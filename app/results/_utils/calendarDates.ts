import {
  type CalendarDate,
  getLocalTimeZone,
  parseDate,
  today,
} from "@internationalized/date";

const DAYS_COUNT = 10;
const DAYS_BEFORE_SELECTED = 3;

export type CalendarDay = {
  date: string;
  isSelected: boolean;
  isDisabled: boolean;
};

const toCalendarDate = (value: string) => {
  try {
    return parseDate(value);
  } catch {
    return null;
  }
};

const latest = (a: CalendarDate, b: CalendarDate) => (a.compare(b) > 0 ? a : b);

export function getCalendarDays(
  leg: "outbound" | "return",
  departureDate: string,
  returnDate: string,
): CalendarDay[] {
  const departure = toCalendarDate(departureDate);
  const back = toCalendarDate(returnDate);
  const selected = leg === "outbound" ? departure : back;

  if (!selected) return [];

  const now = today(getLocalTimeZone());

  const min =
    leg === "return" && departure
      ? latest(now, departure.add({ days: 1 }))
      : now;
  const max = leg === "outbound" && back ? back.subtract({ days: 1 }) : null;

  let start = latest(min, selected.subtract({ days: DAYS_BEFORE_SELECTED }));

  if (max && start.add({ days: DAYS_COUNT - 1 }).compare(max) > 0) {
    start = latest(min, max.subtract({ days: DAYS_COUNT - 1 }));
  }

  return Array.from({ length: DAYS_COUNT }, (_, index) => {
    const day = start.add({ days: index });

    return {
      date: day.toString(),
      isSelected: day.compare(selected) === 0,
      isDisabled:
        day.compare(min) < 0 || (max !== null && day.compare(max) > 0),
    };
  });
}
