type FilteredEmptyProps = {
  onClearFilters: () => void;
};

export default function FilteredEmpty({ onClearFilters }: FilteredEmptyProps) {
  return (
    <div className="text-gray-8 flex flex-col items-center gap-3 rounded-lg border px-4 py-10 text-sm">
      <p>پروازی با این فیلترها پیدا نشد.</p>
      <button
        type="button"
        className="border-primary hover:bg-tint-1 cursor-pointer rounded-lg border px-4 py-2"
        onClick={onClearFilters}
      >
        حذف فیلترها
      </button>
    </div>
  );
}
