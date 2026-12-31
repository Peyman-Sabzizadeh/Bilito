"use client";

import { useEffect, useRef, useState } from "react";
import { toast } from "@heroui/react";

const DURATION_SECONDS = 10 * 60;

export default function PassengerDetailsHeader() {
  const expiredRef = useRef(false);
  const [remainingSeconds, setRemainingSeconds] = useState(DURATION_SECONDS);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRemainingSeconds((previous) => {
        if (previous <= 1) {
          window.clearInterval(interval);
          return 0;
        }

        return previous - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (remainingSeconds !== 0 || expiredRef.current) return;

    expiredRef.current = true;

    toast.danger(
      "زمان تکمیل مشخصات مسافران به پایان رسید. لطفاً دوباره تلاش کنید.",
    );

    const timeout = window.setTimeout(() => {
      window.location.reload();
    }, 2000);

    return () => window.clearTimeout(timeout);
  }, [remainingSeconds]);

  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;

  return (
    <div className="border-gray-5 text-gray-8 flex items-center justify-between rounded-lg border px-4 py-3 max-md:text-xs md:rounded-none md:border-0 md:px-0 md:py-0">
      <h1 className="font-bold">مشخصات مسافران</h1>
      <div className="flex items-center gap-1.5 max-md:font-medium">
        <span>زمان باقی مانده:</span>
        <span
          dir="ltr"
          className={`text-error-1 font-bold tabular-nums max-md:text-sm ${
            remainingSeconds <= 60 ? "animate-pulse" : ""
          }`}
        >
          {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
