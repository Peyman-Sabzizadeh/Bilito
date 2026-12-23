import { Button, Spinner } from "@heroui/react";

type FlightSelectionActionProps = {
  totalPrice: number;
  totalPassengers: number;
  isVisible: boolean;
  onContinue: () => void;
  isLoading: boolean;
};

export default function FlightSelectionAction({
  totalPrice,
  totalPassengers,
  isVisible,
  onContinue,
  isLoading,
}: FlightSelectionActionProps) {
  if (!isVisible) return null;

  return (
    <div className="bg-gray-1 ease-out-fluid fixed inset-x-3 bottom-3 z-50 mx-auto rounded-lg border p-4 shadow-xl/20 backdrop-blur-md transition-[translate,opacity] duration-500 motion-reduce:transition-none md:w-170 starting:translate-y-[calc(100%+3rem)] starting:opacity-0">
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-gray-8 text-xs md:text-sm">
            مجموع قیمت برای {totalPassengers} مسافر
          </span>
          <span className="text-gray-9 text-sm font-bold md:text-base">
            {totalPrice.toLocaleString("fa-IR")} تومان
          </span>
        </div>
        <Button
          isPending={isLoading}
          onClick={onContinue}
          className="bg-primary hover:bg-shade-1 h-auto min-w-36 cursor-pointer rounded-lg px-8 py-3 text-sm font-normal text-white transition-colors md:h-auto"
        >
          {isLoading ? <Spinner size="sm" color="current" /> : "ادامه و رزرو"}
        </Button>
      </div>
    </div>
  );
}
