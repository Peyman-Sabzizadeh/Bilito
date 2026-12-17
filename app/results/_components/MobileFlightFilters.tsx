import { Button, Modal } from "@heroui/react";
import { Funnel } from "lucide-react";
import FlightFilters, { type FlightFiltersProps } from "./FlightFilters";

export default function MobileFlightFilters(props: FlightFiltersProps) {
  return (
    <Modal>
      <Button
        isIconOnly
        variant="ghost"
        aria-label="فیلتر پروازها"
        className="col-start-1 row-start-1 justify-self-start md:hidden"
      >
        <Funnel className="text-gray-7 size-5" />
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
