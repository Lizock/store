import { useEffect } from "react";
import PetTypeIcon from "./icons/PetTypeIcon";

export default function PetDetailModal({ pet, onClose }) {
  useEffect(() => {
    if (!pet) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [pet, onClose]);

  if (!pet) return null;

  const typeLabel = pet.type.charAt(0).toUpperCase() + pet.type.slice(1);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pet-modal-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-plum/40 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close modal"
      />

      <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border-2 border-card-border bg-white shadow-lift">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 font-display text-lg text-plum shadow-soft transition hover:bg-bubblegum hover:text-white"
          aria-label="Close"
        >
          ×
        </button>

        <div className="aspect-[4/3] overflow-hidden bg-blush">
          <img
            src={pet.image}
            alt={`${pet.name}, ${pet.breed}`}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="space-y-4 p-6">
          <div className="flex flex-wrap items-center gap-3">
            <h2
              id="pet-modal-title"
              className="font-display text-3xl font-extrabold text-plum"
            >
              {pet.name}
            </h2>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3 py-1 text-sm font-semibold text-plum">
              <PetTypeIcon type={pet.type} className="h-5 w-5 shrink-0" />
              {typeLabel}
            </span>
          </div>

          <dl className="grid gap-3 text-sm">
            <div>
              <dt className="font-semibold text-plum-muted">Breed</dt>
              <dd className="text-base text-plum">{pet.breed}</dd>
            </div>
            <div>
              <dt className="font-semibold text-plum-muted">Age</dt>
              <dd className="text-base text-plum">{pet.age}</dd>
            </div>
            <div>
              <dt className="font-semibold text-plum-muted">Color</dt>
              <dd className="text-base text-plum">{pet.color}</dd>
            </div>
          </dl>

          <div className="flex items-center justify-between gap-4 border-t border-card-border pt-4">
            <p className="font-display text-3xl font-extrabold text-bubblegum">
              ${pet.price}
            </p>
            <button
              type="button"
              className="rounded-2xl bg-bubblegum px-6 py-3 font-display text-sm font-bold text-white shadow-soft transition hover:opacity-90"
            >
              Adopt {pet.name}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
