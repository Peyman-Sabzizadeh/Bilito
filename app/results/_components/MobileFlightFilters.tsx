import type { FlightFiltersProps } from "../_types/flightFiltersProps";
import { Button, Modal } from "@heroui/react";
import { Funnel } from "lucide-react";
import FlightFilters from "./FlightFilters";

export default function MobileFlightFilters(props: FlightFiltersProps) {
  return (
    <Modal>
      <Button
        isIconOnly
        variant="ghost"
        aria-label="فیلتر پروازها"
        className="relative col-start-1 row-start-1 justify-self-start md:hidden"
      >
        <Funnel className="text-gray-7 size-5" />
        {props.isFiltered && (
          <span
            role="img"
            aria-label="فیلتر فعال"
            className="bg-primary absolute -inset-e-0.5 -top-0.5 size-2 rounded-full"
          />
        )}
      </Button>
      <Modal.Backdrop>
        <Modal.Container placement="center">
          <Modal.Dialog className="overflow-y-auto rounded-lg p-0">
            <Modal.CloseTrigger />
            <div className="*:w-full *:rounded-none *:border-0">
              <FlightFilters {...props} />
            </div>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
