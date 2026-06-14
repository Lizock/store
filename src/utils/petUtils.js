export function parseAgeToDays(age) {
  const normalized = age.toLowerCase().trim();
  const match = normalized.match(/^(\d+)\s*(week|month|year)s?$/);
  if (!match) return 0;

  const value = Number(match[1]);
  const unit = match[2];

  if (unit === "week") return value * 7;
  if (unit === "month") return value * 30;
  if (unit === "year") return value * 365;
  return 0;
}

export function filterAndSortPets(pets, activeFilter, sortBy) {
  const filtered = pets.filter(
    (pet) => activeFilter === "all" || pet.type === activeFilter,
  );

  return [...filtered].sort((a, b) => {
    switch (sortBy) {
      case "name":
        return a.name.localeCompare(b.name);
      case "age":
        return parseAgeToDays(a.age) - parseAgeToDays(b.age);
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      case "color":
        return a.color.localeCompare(b.color);
      case "breed":
        return a.breed.localeCompare(b.breed);
      default:
        return 0;
    }
  });
}
