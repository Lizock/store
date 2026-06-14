import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import HomePage from "../pages/HomePage";
import pets from "../data/pets";

describe("HomePage end-to-end flows", () => {
  it("renders the shop header and all available pets", () => {
    render(<HomePage />);

    expect(screen.getByRole("heading", { name: /petal pet shop/i })).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /view details for/i })).toHaveLength(
      pets.length,
    );
  });

  it("filters the gallery to kittens only", async () => {
    const user = userEvent.setup();
    render(<HomePage />);

    await user.click(screen.getByRole("button", { name: /kittens/i }));

    const kittenCount = pets.filter((pet) => pet.type === "kitten").length;
    expect(screen.getAllByRole("button", { name: /view details for/i })).toHaveLength(
      kittenCount,
    );
    expect(screen.queryByRole("button", { name: /view details for biscuit/i })).not.toBeInTheDocument();
  });

  it("sorts pets by price low to high", async () => {
    const user = userEvent.setup();
    render(<HomePage />);

    await user.selectOptions(screen.getByLabelText(/sort by/i), "price-asc");

    const expectedPrices = [...pets]
      .sort((a, b) => a.price - b.price)
      .map((pet) => `$${pet.price}`);

    const cards = screen.getAllByRole("button", { name: /view details for/i });
    const prices = cards.map((card) => within(card).getByText(/^\$/).textContent);
    expect(prices).toEqual(expectedPrices);
  });

  it("opens the pet detail modal when a card is clicked", async () => {
    const user = userEvent.setup();
    render(<HomePage />);

    await user.click(screen.getByRole("button", { name: /view details for mochi/i }));

    expect(screen.getByRole("dialog", { name: /mochi/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /adopt mochi/i })).toBeInTheDocument();
  });

  it("closes the detail modal with the close button", async () => {
    const user = userEvent.setup();
    render(<HomePage />);

    await user.click(screen.getByRole("button", { name: /view details for mochi/i }));
    await user.click(screen.getByRole("button", { name: /^close$/i }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("adopts a pet, shows welcome message, and removes pet from gallery", async () => {
    const user = userEvent.setup();
    render(<HomePage />);

    await user.click(screen.getByRole("button", { name: /view details for mochi/i }));
    await user.click(screen.getByRole("button", { name: /adopt mochi/i }));

    expect(screen.getByRole("dialog", { name: /welcome your new friend/i })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /view details for mochi/i })).not.toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /view details for/i })).toHaveLength(
      pets.length - 1,
    );

    await user.click(screen.getByRole("button", { name: /^ok$/i }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("shows empty state when a filter has no matching pets after adoptions", async () => {
    const user = userEvent.setup();
    render(<HomePage />);

    const hamsters = pets.filter((pet) => pet.type === "hamster");

    for (const hamster of hamsters) {
      await user.click(
        screen.getByRole("button", { name: new RegExp(`view details for ${hamster.name}`, "i") }),
      );
      await user.click(
        screen.getByRole("button", { name: new RegExp(`adopt ${hamster.name}`, "i") }),
      );
      await user.click(screen.getByRole("button", { name: /^ok$/i }));
    }

    await user.click(screen.getByRole("button", { name: /hamsters/i }));

    expect(screen.getByText(/no pets found/i)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /view details for/i })).not.toBeInTheDocument();
  });
});
