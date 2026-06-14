import PetTypeIcon from "./icons/PetTypeIcon";

export default function PetCard({ pet, onClick, animationDelay = 0 }) {
  const typeLabel = pet.type.charAt(0).toUpperCase() + pet.type.slice(1);

  return (
    <article
      className="animate-card-enter cursor-pointer overflow-hidden rounded-2xl border-2 border-card-border bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-lift"
      style={{ animationDelay: `${animationDelay}ms` }}
      onClick={() => onClick(pet)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onClick(pet);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${pet.name}`}
    >
      <div className="aspect-square overflow-hidden bg-blush">
        <img
          src={pet.image}
          alt={`${pet.name}, ${pet.breed}`}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-xl font-bold text-plum">
            {pet.name}
          </h3>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-mint px-3 py-1 text-xs font-semibold text-plum">
            <PetTypeIcon type={pet.type} className="h-5 w-5 shrink-0" />
            {typeLabel}
          </span>
        </div>

        <dl className="space-y-1.5 text-sm">
          <div className="flex gap-2">
            <dt className="font-semibold text-plum-muted">Breed</dt>
            <dd className="text-plum">{pet.breed}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="font-semibold text-plum-muted">Age</dt>
            <dd className="text-plum">{pet.age}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="font-semibold text-plum-muted">Color</dt>
            <dd className="text-plum">{pet.color}</dd>
          </div>
        </dl>

        <p className="font-display text-2xl font-extrabold text-bubblegum">
          ${pet.price}
        </p>
      </div>
    </article>
  );
}
