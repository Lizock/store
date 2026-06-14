import PetCard from "./PetCard";
import { PawIcon } from "./icons/PetTypeIcon";

export default function PetGallery({ pets, activeFilter, onPetClick }) {
  if (pets.length === 0) {
    return (
      <div className="flex min-h-[280px] items-center justify-center rounded-2xl border-2 border-dashed border-card-border bg-white/60">
        <p className="flex items-center gap-2 font-display text-lg font-bold text-plum-muted">
          No pets found
          <PawIcon className="h-6 w-6 shrink-0" />
        </p>
      </div>
    );
  }

  return (
    <div
      key={activeFilter}
      className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
    >
      {pets.map((pet, index) => (
        <PetCard
          key={pet.id}
          pet={pet}
          onClick={onPetClick}
          animationDelay={index * 60}
        />
      ))}
    </div>
  );
}
