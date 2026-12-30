import { Check, Ticket, Users, Wallet } from "lucide-react";

const steps = [
  { id: "select", label: "انتخاب بلیت", icon: Check },
  { id: "passengers", label: "مشخصات", icon: Users },
  { id: "payment", label: "تایید بلیت و پرداخت", icon: Wallet },
  { id: "issue", label: "صدور بلیت", icon: Ticket },
] as const;

export type BookingStep = (typeof steps)[number]["id"];

type BookingStepperProps = {
  step: BookingStep;
};

const styles = {
  completed: {
    circle: "bg-tint-1 text-tint-4",
    label: "text-tint-4",
  },
  current: {
    circle: "bg-tint-2 text-primary",
    label: "text-primary text-xs font-bold md:text-base",
  },
  upcoming: {
    circle: "bg-gray-2 text-gray-5",
    label: "text-gray-5",
  },
};

export default function BookingStepper({ step }: BookingStepperProps) {
  const currentIndex = steps.findIndex((item) => item.id === step);

  return (
    <nav
      aria-label="مراحل خرید بلیط"
      className="m-auto w-full py-4 md:w-[70%] md:py-8"
    >
      <ol className="flex items-start">
        {steps.map(({ id, label, icon: Icon }, index) => {
          const status =
            index < currentIndex
              ? "completed"
              : index === currentIndex
                ? "current"
                : "upcoming";

          return (
            <li
              key={id}
              aria-current={status === "current" ? "step" : undefined}
              className="flex items-start not-last:flex-auto"
            >
              <div className="flex flex-col items-center gap-2">
                <span
                  className={`flex size-8 items-center justify-center rounded-full md:size-10 ${styles[status].circle}`}
                >
                  <Icon aria-hidden className="size-4 md:size-5" />
                </span>
                <span
                  className={`flex h-6 items-center text-[10px] whitespace-nowrap md:text-sm ${styles[status].label}`}
                >
                  {label}
                </span>
              </div>

              {index < steps.length - 1 && (
                <span
                  aria-hidden
                  className="bg-gray-5 md:bg-gray-3 mx-1 mt-4 h-px flex-1 md:mx-4 md:mt-5"
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
