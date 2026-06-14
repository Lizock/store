const SORT_OPTIONS = [
  { value: "name", label: "Name (A–Z)" },
  { value: "age", label: "Age (youngest first)" },
  { value: "price-asc", label: "Price (low → high)" },
  { value: "price-desc", label: "Price (high → low)" },
  { value: "color", label: "Color (A–Z)" },
  { value: "breed", label: "Breed (A–Z)" },
];

export default function SortBar({ sortBy, onSortChange }) {
  return (
    <div className="mb-6 flex flex-wrap items-center gap-3">
      <label
        htmlFor="sort-by"
        className="font-display text-sm font-bold text-plum"
      >
        Sort by:
      </label>
      <select
        id="sort-by"
        value={sortBy}
        onChange={(event) => onSortChange(event.target.value)}
        className="btn-surface-light min-w-[220px] cursor-pointer rounded-2xl border-2 border-card-border px-4 py-2.5 font-body text-sm shadow-soft outline-none focus:border-bubblegum"
      >
        {SORT_OPTIONS.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
    </div>
  );
}
