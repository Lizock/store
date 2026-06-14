import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Sidebar from "../components/Sidebar";

describe("Sidebar", () => {
  it("calls onFilterChange when a filter is clicked", async () => {
    const user = userEvent.setup();
    const onFilterChange = jest.fn();

    render(<Sidebar activeFilter="all" onFilterChange={onFilterChange} />);

    await user.click(screen.getByRole("button", { name: /puppies/i }));

    expect(onFilterChange).toHaveBeenCalledWith("puppy");
  });

  it("renders all filter options", () => {
    render(<Sidebar activeFilter="all" onFilterChange={jest.fn()} />);

    expect(screen.getByRole("button", { name: /all pets/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /kittens/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /puppies/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /bunnies/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /hamsters/i })).toBeInTheDocument();
  });
});
