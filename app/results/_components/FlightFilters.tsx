import {
  Accordion,
  I18nProvider,
  Label,
  Separator,
  Slider,
} from "@heroui/react";
import { ChevronDown } from "lucide-react";

export default function FlightFilters() {
  return (
    <div className="border-gray-2 bg-gray-1 flex w-70 flex-col gap-4 rounded-lg border p-6 text-sm">
      <div className="flex items-center justify-between">
        <span className="text-gray-8">تعداد نتایج: 8</span>
        <button className="text-primary cursor-pointer text-xs">
          پاک کردن فیلترها
        </button>
      </div>
      <Separator />
      <Accordion
        className="**:data-[slot=accordion-trigger]:px-0 **:data-[slot=accordion-trigger]:hover:bg-transparent [&_.accordion\_\_body-inner]:px-0"
        allowsMultipleExpanded
      >
        <Accordion.Item>
          <Accordion.Heading>
            <Accordion.Trigger className="group text-gray-8 gap-5 text-right transition">
              قیمت
              <ChevronDown className="size-4 shrink-0 duration-250 group-aria-expanded:-rotate-180" />
            </Accordion.Trigger>
          </Accordion.Heading>
          <Accordion.Panel>
            <Accordion.Body className="text-gray-7">
              <I18nProvider locale="en-US">
                <Slider
                  dir="ltr"
                  className="w-full max-w-xs"
                  defaultValue={[0, 1000]}
                  // formatOptions={{ currency: "IRR", style: "currency" }}
                  maxValue={1000}
                  minValue={0}
                  step={50}
                >
                  {/* <Label>Price Range</Label> */}
                  <Slider.Output />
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
        <Accordion.Item>
          <Accordion.Heading>
            <Accordion.Trigger className="group text-gray-8 gap-5 text-right transition">
              زمان حرکت
              <ChevronDown className="size-4 shrink-0 duration-250 group-aria-expanded:-rotate-180" />
            </Accordion.Trigger>
          </Accordion.Heading>
          <Accordion.Panel>
            <Accordion.Body className="text-gray-7">
              بازه زمانی حرکت
            </Accordion.Body>
          </Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item>
          <Accordion.Heading>
            <Accordion.Trigger className="group text-gray-8 gap-5 text-right transition">
              شرکت هواپیمایی
              <ChevronDown className="size-4 shrink-0 duration-250 group-aria-expanded:-rotate-180" />
            </Accordion.Trigger>
          </Accordion.Heading>
          <Accordion.Panel>
            <Accordion.Body className="text-gray-7">
              لیست شرکت های هواپیمایی
            </Accordion.Body>
          </Accordion.Panel>
        </Accordion.Item>
      </Accordion>
    </div>
  );
}
