import type { FlightFiltersState } from "../_types/flightFiltersState";
import {
  Accordion,
  Checkbox,
  CheckboxGroup,
  I18nProvider,
  Separator,
  Slider,
} from "@heroui/react";
import { ChevronDown, Funnel } from "lucide-react";
import { toTime } from "../_utils/time";

export type FlightFiltersProps = {
  disabled: boolean;
  activeFilterState: {
    price: boolean;
    time: boolean;
    airlines: boolean;
  };
  isFiltered: boolean;
  resultsCount: number;
  filters: FlightFiltersState;
  initialFilters: FlightFiltersState;
  setFilters: React.Dispatch<React.SetStateAction<FlightFiltersState | null>>;
};

export default function FlightFilters({
  disabled,
  activeFilterState,
  isFiltered,
  resultsCount,
  filters,
  initialFilters,
  setFilters,
}: FlightFiltersProps) {
  return (
    <div
      inert={disabled}
      className={`${disabled ? "opacity-50" : ""} border-gray-2 bg-gray-1 flex w-70 flex-col gap-4 rounded-lg border p-6 text-sm`}
    >
      <span className="text-gray-8 m-auto flex items-center gap-1">
        <Funnel className="size-4" />
        <span>فیلترها</span>
      </span>
      <div className="flex items-center justify-between">
        <span className="text-gray-8">تعداد نتایج: {resultsCount}</span>
        {isFiltered && (
          <button
            onClick={() => setFilters(null)}
            className="text-primary cursor-pointer text-xs"
          >
            پاک کردن فیلترها
          </button>
        )}
      </div>
      <Separator />
      <Accordion
        defaultExpandedKeys={["price"]}
        className="**:data-[slot=accordion-trigger]:px-1 **:data-[slot=accordion-trigger]:hover:bg-transparent [&_.accordion\_\_body-inner]:px-1"
        allowsMultipleExpanded
      >
        <Accordion.Item id="price">
          <Accordion.Heading>
            <Accordion.Trigger className="group text-gray-8 gap-5 text-right transition">
              <span>
                <span>قیمت</span>
                {activeFilterState.price && (
                  <span
                    className="bg-primary ms-2 inline-block size-2 rounded-full"
                    aria-label="فیلتر قیمت فعال"
                  />
                )}
              </span>
              <ChevronDown className="size-4 shrink-0 duration-250 group-aria-expanded:-rotate-180" />
            </Accordion.Trigger>
          </Accordion.Heading>
          <Accordion.Panel>
            <Accordion.Body className="text-gray-7">
              <I18nProvider locale="en-US">
                <Slider
                  aria-label="بازه قیمتی"
                  dir="ltr"
                  className="w-full max-w-xs"
                  minValue={initialFilters.priceRange[0]}
                  maxValue={initialFilters.priceRange[1]}
                  step={1_000_000}
                  value={filters.priceRange}
                  onChange={(value) =>
                    setFilters({
                      ...filters,
                      priceRange: value as [number, number],
                    })
                  }
                >
                  <Slider.Output
                    className="text-gray-8 flex w-full justify-between"
                    style={{ gridColumn: "1 / -1", gridRow: 1 }}
                  >
                    {({ state }) => (
                      <>
                        <span>از {state.getThumbValueLabel(0)}</span>
                        <span>تا {state.getThumbValueLabel(1)}</span>
                      </>
                    )}
                  </Slider.Output>
                  <Slider.Track>
                    {({ state }) => (
                      <>
                        <Slider.Fill />
                        {state.values.map((_, i) => (
                          <Slider.Thumb key={i} index={i} />
                        ))}
                      </>
                    )}
                  </Slider.Track>
                </Slider>
              </I18nProvider>
            </Accordion.Body>
          </Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item id="time">
          <Accordion.Heading>
            <Accordion.Trigger className="group text-gray-8 gap-5 text-right transition">
              <span>
                <span>زمان حرکت</span>
                {activeFilterState.time && (
                  <span
                    className="bg-primary ms-2 inline-block size-2 rounded-full"
                    aria-label="فیلتر زمان حرکت فعال"
                  />
                )}
              </span>
              <ChevronDown className="size-4 shrink-0 duration-250 group-aria-expanded:-rotate-180" />
            </Accordion.Trigger>
          </Accordion.Heading>
          <Accordion.Panel>
            <Accordion.Body className="text-gray-7">
              <I18nProvider locale="en-US">
                <Slider
                  dir="ltr"
                  aria-label="بازه زمانی"
                  className="w-full max-w-xs"
                  minValue={initialFilters.departureTimeRange[0]}
                  maxValue={initialFilters.departureTimeRange[1]}
                  step={30}
                  value={filters.departureTimeRange}
                  onChange={(value) =>
                    setFilters({
                      ...filters,
                      departureTimeRange: value as [number, number],
                    })
                  }
                >
                  <Slider.Output
                    className="text-gray-8 flex w-full justify-between"
                    style={{ gridColumn: "1 / -1", gridRow: 1 }}
                  >
                    {({ state }) => (
                      <>
                        <span>از {toTime(state.values[0])}</span>
                        <span>تا {toTime(state.values[1])}</span>
                      </>
                    )}
                  </Slider.Output>
                  <Slider.Track>
                    {({ state }) => (
                      <>
                        <Slider.Fill />
                        {state.values.map((_, i) => (
                          <Slider.Thumb key={i} index={i} />
                        ))}
                      </>
                    )}
                  </Slider.Track>
                </Slider>
              </I18nProvider>
            </Accordion.Body>
          </Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item id="airline">
          <Accordion.Heading>
            <Accordion.Trigger className="group text-gray-8 gap-5 text-right transition">
              <span>
                <span>شرکت هواپیمایی</span>
                {activeFilterState.airlines && (
                  <span
                    className="bg-primary ms-2 inline-block size-2 rounded-full"
                    aria-label="فیلتر شرکت هواپیمایی فعال"
                  />
                )}
              </span>
              <ChevronDown className="size-4 shrink-0 duration-250 group-aria-expanded:-rotate-180" />
            </Accordion.Trigger>
          </Accordion.Heading>
          <Accordion.Panel>
            <Accordion.Body className="text-gray-8">
              <CheckboxGroup
                aria-label="شرکت هواپیمایی"
                value={filters.airlines}
                onChange={(value) =>
                  setFilters({ ...filters, airlines: value })
                }
              >
                {initialFilters.airlines.map((airline) => (
                  <Checkbox
                    aria-label={airline}
                    key={airline}
                    value={airline}
                    className="group"
                  >
                    <Checkbox.Content className="flex-row gap-2">
                      <Checkbox.Control className="border-gray-4 before:bg-primary rounded-sm border group-data-[selected=true]:border-none before:rounded-sm">
                        <Checkbox.Indicator />
                      </Checkbox.Control>
                      <span>{airline}</span>
                    </Checkbox.Content>
                  </Checkbox>
                ))}
              </CheckboxGroup>
            </Accordion.Body>
          </Accordion.Panel>
        </Accordion.Item>
      </Accordion>
    </div>
  );
}
