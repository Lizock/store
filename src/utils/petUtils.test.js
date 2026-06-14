import { filterAndSortPets, parseAgeToDays } from "./petUtils";

const samplePets = [
  {
    id: 1,
    name: "Zara",
    type: "kitten",
    breed: "Tabby",
    age: "12 weeks",
    color: "orange",
    price: 300,
    image: "/images/zara.png",
  },
  {
    id: 2,
    name: "Alfie",
    type: "puppy",
    breed: "Beagle",
    age: "8 weeks",
    color: "brown",
    price: 400,
    image: "/images/alfie.png",
  },
  {
    id: 3,
    name: "Mochi",
    type: "kitten",
    breed: "Fold",
    age: "6 months",
    color: "cream",
    price: 250,
    image: "/images/mochi.png",
  },
];

describe("parseAgeToDays", () => {
  it("converts weeks to days", () => {
    expect(parseAgeToDays("8 weeks")).toBe(56);
  });

  it("converts months to days", () => {
    expect(parseAgeToDays("6 months")).toBe(180);
  });

  it("converts years to days", () => {
    expect(parseAgeToDays("1 year")).toBe(365);
  });

  it("returns 0 for invalid age strings", () => {
    expect(parseAgeToDays("unknown")).toBe(0);
  });
});

describe("filterAndSortPets", () => {
  it("returns all pets when filter is all", () => {
    expect(filterAndSortPets(samplePets, "all", "name")).toHaveLength(3);
  });

  it("filters pets by type", () => {
    const kittens = filterAndSortPets(samplePets, "kitten", "name");
    expect(kittens).toHaveLength(2);
    expect(kittens.every((pet) => pet.type === "kitten")).toBe(true);
  });

  it("sorts pets by name A-Z", () => {
    const sorted = filterAndSortPets(samplePets, "all", "name");
    expect(sorted.map((pet) => pet.name)).toEqual(["Alfie", "Mochi", "Zara"]);
  });

  it("sorts pets by age youngest first", () => {
    const sorted = filterAndSortPets(samplePets, "all", "age");
    expect(sorted.map((pet) => pet.name)).toEqual(["Alfie", "Zara", "Mochi"]);
  });

  it("sorts pets by price ascending", () => {
    const sorted = filterAndSortPets(samplePets, "all", "price-asc");
    expect(sorted.map((pet) => pet.price)).toEqual([250, 300, 400]);
  });

  it("sorts pets by price descending", () => {
    const sorted = filterAndSortPets(samplePets, "all", "price-desc");
    expect(sorted.map((pet) => pet.price)).toEqual([400, 300, 250]);
  });
});
