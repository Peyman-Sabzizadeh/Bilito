type SortItems = {
  value: "recommended" | "cheapest" | "mostExpensive";
  label: string;
};

export const flightSortItems: SortItems[] = [
  { value: "recommended", label: "پیشنهاد بیلیتو" },
  { value: "cheapest", label: "ارزان‌ترین" },
  { value: "mostExpensive", label: "گران‌ترین" },
];
