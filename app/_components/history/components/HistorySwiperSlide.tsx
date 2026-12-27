import RemoveItemButton from "./RemoveItemButton";
import RouteButton from "./RouteButton";

type HistorySwiperSlideProps = {
  item: {
    id: string;
    flightType: "domestic" | "international";
    from: string;
    to: string;
  };
  removeItem: (id: string) => void;
};

export default function HistorySwiperSlide({
  item,
  removeItem,
}: HistorySwiperSlideProps) {
  return (
    <div className="border-gray-3 hover:bg-gray-2 flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 transition-colors">
      <RemoveItemButton removeItem={removeItem} itemId={item.id} />
      <RouteButton item={item} />
    </div>
  );
}
