"use client";

import { useRouter } from "next/navigation";

type BookingNavigationParams = {
  outboundId: number;
  returnId?: number;
  adult: number;
  child: number;
  infant: number;
};

export default function useBookingNavigation() {
  const router = useRouter();

  const navigateToBooking = ({
    outboundId,
    returnId,
    adult,
    child,
    infant,
  }: BookingNavigationParams) => {
    const params = new URLSearchParams({
      outbound: String(outboundId),
    });

    if (adult > 0) params.set("adult", String(adult));
    if (child > 0) params.set("child", String(child));
    if (infant > 0) params.set("infant", String(infant));

    if (returnId !== undefined) {
      params.set("return", String(returnId));
    }

    router.push(`/booking?${params.toString()}`);
  };

  return { navigateToBooking };
}
