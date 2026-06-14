import PetTypeIcon from "./icons/PetTypeIcon";

const FILTERS = [
  { id: "all", label: "All Pets" },
  { id: "kitten", label: "Kittens" },
  { id: "puppy", label: "Puppies" },
  { id: "bunny", label: "Bunnies" },
  { id: "hamster", label: "Hamsters" },
];

export default function Sidebar({ activeFilter, onFilterChange }) {
  return (
    <aside className="w-full shrink-0 lg:w-56">
      <nav
        className="flex gap-2 overflow-x-auto rounded-2xl bg-rose-sidebar p-3 lg:flex-col lg:overflow-visible lg:p-4"
        aria-label="Pet filters"
      >
        {FILTERS.map(({ id, label }) => {
          const isActive = activeFilter === id;

          return (
            <button
              key={id}
              type="button"
              onClick={() => onFilterChange(id)}
              className={`flex shrink-0 items-center gap-2 rounded-2xl px-4 py-3 text-left font-body text-sm font-semibold transition-all ${
                isActive
                  ? "bg-bubblegum text-white shadow-soft"
                  : "bg-white text-plum hover:shadow-soft"
              }`}
            >
              <PetTypeIcon type={id} />
              {label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
