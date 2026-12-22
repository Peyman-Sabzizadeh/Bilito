import { Button } from "@heroui/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type NavigationButtonProps = {
  type: "next" | "prev";
  setElement: (element: HTMLButtonElement | null) => void;
  variant?: "default" | "calendar";
};

const variantClasses = {
  default: "size-10.5",
  calendar: "size-8",
};

export default function NavigationButton({
  type,
  setElement,
  variant = "default",
}: NavigationButtonProps) {
  const Icon = type === "next" ? ChevronLeft : ChevronRight;
  return (
    <Button
      ref={setElement}
      isIconOnly
      className={`text-gray-7 border-gray-3 rounded-xl border bg-transparent p-0 max-md:hidden ${variantClasses[variant]}`}
    >
      <Icon
        className={`${variant === "default" ? "size-6" : "size-5"}`}
        strokeWidth={1.5}
      />
    </Button>
  );
}
