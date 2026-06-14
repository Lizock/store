import { useMemo, useState } from "react";
import pets from "../data/pets";
import Sidebar from "../components/Sidebar";
import SortBar from "../components/SortBar";
import PetGallery from "../components/PetGallery";
import PetDetailModal from "../components/PetDetailModal";
import WelcomeModal from "../components/WelcomeModal";
import { filterAndSortPets } from "../utils/petUtils";

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [selectedPet, setSelectedPet] = useState(null);
  const [adoptedPetIds, setAdoptedPetIds] = useState([]);
  const [showWelcome, setShowWelcome] = useState(false);

  const availablePets = useMemo(
    () => pets.filter((pet) => !adoptedPetIds.includes(pet.id)),
    [adoptedPetIds],
  );

  const filteredPets = useMemo(
    () => filterAndSortPets(availablePets, activeFilter, sortBy),
    [availablePets, activeFilter, sortBy],
  );

  const handleAdopt = (pet) => {
    setAdoptedPetIds((prev) => [...prev, pet.id]);
    setSelectedPet(null);
    setShowWelcome(true);
  };

  return (
    <div className="min-h-screen bg-blush">
      <header className="border-b border-card-border bg-white/70 px-4 py-5 shadow-soft backdrop-blur-sm sm:px-6">
        <h1 className="flex items-center gap-2 font-display text-2xl font-extrabold text-plum sm:text-3xl">
          <img
            src="/favicon.png"
            alt=""
            aria-hidden="true"
            className="h-8 w-8 shrink-0 object-contain sm:h-9 sm:w-9"
          />
          Petal Pet Shop
        </h1>
      </header>

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 lg:flex-row lg:px-6">
        <Sidebar
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />

        <main className="min-w-0 flex-1">
          <SortBar sortBy={sortBy} onSortChange={setSortBy} />
          <PetGallery
            pets={filteredPets}
            activeFilter={activeFilter}
            onPetClick={setSelectedPet}
          />
        </main>
      </div>

      <PetDetailModal
        pet={selectedPet}
        onClose={() => setSelectedPet(null)}
        onAdopt={handleAdopt}
      />

      {showWelcome && <WelcomeModal onClose={() => setShowWelcome(false)} />}
    </div>
  );
}
