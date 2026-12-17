import Image from "next/image";
import emptyState from "@/_assets/empty-state/empty-state.svg";

type NoFlightsProps = {
  message: string;
};

export default function NoFlights({ message }: NoFlightsProps) {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-8 text-center md:gap-4">
      <Image
        src={emptyState}
        alt="پروازی وجود ندارد!"
        className="h-30 w-auto md:h-40"
        loading="eager"
      />
      <span className="border-gray-3 text-gray-6 w-full rounded-lg border py-4 max-md:text-sm md:w-fit md:px-8">
        {message}
      </span>
    </div>
  );
}
