"use client";

import { today, getLocalTimeZone } from "@internationalized/date";
import { useRef } from "react";
import {
  DateField,
  DateRangePicker,
  FieldError,
  I18nProvider,
  RangeCalendar,
} from "@heroui/react";
import { ChevronDown } from "lucide-react";
import { toJalaali } from "jalaali-js";
import { useFlightSearch } from "@/_store/flightSearchStore";

type FlightDateRangePickerProps = {
  submitAttempted: boolean;
  isLoading: boolean;
};

export default function FlightDateRangePicker({
  submitAttempted,
  isLoading,
}: FlightDateRangePickerProps) {
  const now = today(getLocalTimeZone());

  const tripType = useFlightSearch((state) => state.tripType);
  const rangeDate = useFlightSearch((state) => state.rangeDate);
  const setRangeDate = useFlightSearch((state) => state.setRangeDate);
  const isRoundTrip = tripType === "round-trip";
  const startPersianDate = rangeDate
    ? toJalaali(
        rangeDate.start.year,
        rangeDate.start.month,
        rangeDate.start.day,
      )
    : null;
  const endPersianDate = rangeDate
    ? toJalaali(rangeDate.end.year, rangeDate.end.month, rangeDate.end.day)
    : null;
  const triggerRef = useRef<HTMLButtonElement>(null);
  const isInvalid = isRoundTrip && !rangeDate && submitAttempted;
  return (
    <I18nProvider locale="fa-IR-u-ca-persian">
      <DateRangePicker
        value={rangeDate}
        onChange={setRangeDate}
        endName="endDate"
        startName="startDate"
        aria-label="Flight date range picker"
        className={`w-full flex-2 ${!isRoundTrip && "hidden"}`}
        isInvalid={isInvalid}
        isDisabled={isLoading}
      >
        <DateField.Group
          onClick={() => triggerRef.current?.click()}
          className="border-gray-3 h-14 cursor-pointer justify-between rounded-lg border px-1 shadow-none md:h-12"
        >
          {!rangeDate ? (
            <div className="text-gray-8 mr-2 w-full max-md:font-medium">
              تاریخ رفت و برگشت
            </div>
          ) : (
            <div className="flex gap-2 pr-2">
              <div className="text-gray-8 max-md:font-medium" dir="ltr">
                {`${startPersianDate?.jy} / ${String(
                  startPersianDate?.jm,
                ).padStart(
                  2,
                  "0",
                )} / ${String(startPersianDate?.jd).padStart(2, "0")}`}
              </div>
              <DateRangePicker.RangeSeparator />
              <div className="text-gray-8 max-md:font-medium" dir="ltr">
                {`${endPersianDate?.jy} / ${String(endPersianDate?.jm).padStart(
                  2,
                  "0",
                )} / ${String(endPersianDate?.jd).padStart(2, "0")}`}
              </div>
            </div>
          )}
          <DateField.Suffix>
            <DateRangePicker.Trigger ref={triggerRef}>
              <DateRangePicker.TriggerIndicator className="text-gray-8 size-5">
                <ChevronDown size={18} className="md:hidden" />
              </DateRangePicker.TriggerIndicator>
            </DateRangePicker.Trigger>
          </DateField.Suffix>
        </DateField.Group>
        <DateRangePicker.Popover className="w-82 max-w-none">
          <RangeCalendar
            aria-label="Flight dates"
            isDateUnavailable={(date) => date.compare(now) < 0}
            className="w-auto max-w-none"
          >
            <RangeCalendar.Header>
              <RangeCalendar.YearPickerTrigger>
                <RangeCalendar.YearPickerTriggerHeading />
                <RangeCalendar.YearPickerTriggerIndicator />
              </RangeCalendar.YearPickerTrigger>
              <RangeCalendar.NavButton slot="next" />
              <RangeCalendar.NavButton slot="previous" />
            </RangeCalendar.Header>
            <RangeCalendar.Grid>
              <RangeCalendar.GridHeader>
                {(day) => (
                  <RangeCalendar.HeaderCell>{day}</RangeCalendar.HeaderCell>
                )}
              </RangeCalendar.GridHeader>
              <RangeCalendar.GridBody>
                {(date) => <RangeCalendar.Cell date={date} />}
              </RangeCalendar.GridBody>
            </RangeCalendar.Grid>
            <RangeCalendar.YearPickerGrid>
              <RangeCalendar.YearPickerGridBody>
                {({ year }) => <RangeCalendar.YearPickerCell year={year} />}
              </RangeCalendar.YearPickerGridBody>
            </RangeCalendar.YearPickerGrid>
          </RangeCalendar>
        </DateRangePicker.Popover>
        <div className="relative">
          <FieldError className="absolute inset-s-0 top-full text-xs md:mt-1">
            لطفا تاریخ رفت و برگشت را انتخاب کنید
          </FieldError>
        </div>
      </DateRangePicker>
    </I18nProvider>
  );
}
