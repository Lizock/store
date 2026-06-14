const ICONS = {
  all: { src: "/icons/paw.svg", alt: "All pets" },
  kitten: { src: "/icons/cat.svg", alt: "Kitten" },
  puppy: { src: "/icons/dog.svg", alt: "Puppy" },
  bunny: { src: "/icons/bunny.svg", alt: "Bunny" },
  hamster: { src: "/icons/hamster.svg", alt: "Hamster" },
};

export default function PetTypeIcon({ type, className = "h-6 w-6 shrink-0" }) {
  const icon = ICONS[type];
  if (!icon) return null;

  return (
    <img
      src={icon.src}
      alt=""
      aria-hidden="true"
      className={`${className} object-contain`}
    />
  );
}

export function PawIcon({ className = "h-6 w-6 shrink-0" }) {
  return <PetTypeIcon type="all" className={className} />;
}
