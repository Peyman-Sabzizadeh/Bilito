type FlightSelectionActionProps = {
  totalPrice: number;
  totalPassengers: number;
  isVisible: boolean;
  onContinue: () => void;
};

export default function FlightSelectionAction({
  totalPrice,
  totalPassengers,
  isVisible,
  onContinue,
}: FlightSelectionActionProps) {
  return (
    <div
      className={`${isVisible ? "visible translate-y-0 opacity-100" : "invisible translate-y-[calc(100%+3rem)] opacity-0"} bg-gray-1 ease-out-fluid fixed inset-x-3 bottom-3 z-50 mx-auto rounded-lg border p-4 shadow-xl/20 backdrop-blur-md transition-[translate,opacity,visibility] duration-500 motion-reduce:transition-none md:w-200`}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-gray-8 text-xs md:text-sm">
            مجموع قیمت برای {totalPassengers} مسافر
          </span>
          <span className="text-gray-9 text-sm font-bold md:text-base">
            {totalPrice.toLocaleString("fa-IR")} تومان
          </span>
        </div>
        <button
          type="button"
          onClick={onContinue}
          className="bg-primary hover:bg-shade-1 cursor-pointer rounded-lg px-8 py-3 text-sm text-white transition-colors"
        >
          ادامه و رزرو
        </button>
      </div>
    </div>
  );
}
