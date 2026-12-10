import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { LineNumbers } from "../../components/LineNumbers";

describe("LineNumbers", () => {
  it("renderiza a quantidade de linhas configurada", () => {
    render(<LineNumbers count={3} active={new Set()} currentLine={1} onToggle={vi.fn()} />);

    expect(screen.getAllByRole("button")).toHaveLength(3);
  });

  it("marca os breakpoints com aria-pressed e bolinha vermelha", () => {
    render(<LineNumbers count={3} active={new Set([2])} currentLine={1} onToggle={vi.fn()} />);

    const marcada = screen.getByRole("button", { name: /na linha 2$/ });
    const livre = screen.getByRole("button", { name: /na linha 3$/ });

    expect(marcada).toHaveAttribute("aria-pressed", "true");
    expect(marcada.querySelector(".bg-red")).not.toBeNull();
    expect(livre).toHaveAttribute("aria-pressed", "false");
    expect(livre.querySelector(".bg-red")).toBeNull();
  });

  it("destaca a linha atual", () => {
    render(<LineNumbers count={3} active={new Set()} currentLine={2} onToggle={vi.fn()} />);

    expect(screen.getByRole("button", { name: /na linha 2$/ })).toHaveClass("bg-line/50");
    expect(screen.getByRole("button", { name: /na linha 1$/ })).not.toHaveClass("bg-line/50");
  });

  it("repassa a linha clicada", async () => {
    const onToggle = vi.fn();
    const user = userEvent.setup();

    render(<LineNumbers count={3} active={new Set()} currentLine={1} onToggle={onToggle} />);

    await user.click(screen.getByRole("button", { name: /na linha 2$/ }));

    expect(onToggle).toHaveBeenCalledWith(2);
  });
});
