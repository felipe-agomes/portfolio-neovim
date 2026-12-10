import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { LineNumbers } from "../../components/LineNumbers";

function renderLines(count = 3): void {
  render(<LineNumbers count={count} active={new Set()} onToggle={vi.fn()} />);
}

describe("LineNumbers", () => {
  it("renderiza a quantidade de linhas configurada", () => {
    renderLines(3);

    expect(screen.getAllByRole("button")).toHaveLength(3);
  });

  it("marca os breakpoints com aria-pressed e bolinha vermelha", () => {
    render(<LineNumbers count={3} active={new Set([2])} onToggle={vi.fn()} />);

    const marcada = screen.getByRole("button", { name: /na linha 2$/ });
    const livre = screen.getByRole("button", { name: /na linha 3$/ });

    expect(marcada).toHaveAttribute("aria-pressed", "true");
    expect(marcada.querySelector(".bg-red")).not.toBeNull();
    expect(livre).toHaveAttribute("aria-pressed", "false");
    expect(livre.querySelector(".bg-red")).toBeNull();
  });

  it("repassa a linha clicada", async () => {
    const onToggle = vi.fn();
    const user = userEvent.setup();

    render(<LineNumbers count={3} active={new Set()} onToggle={onToggle} />);

    await user.click(screen.getByRole("button", { name: /na linha 2$/ }));

    expect(onToggle).toHaveBeenCalledWith(2);
  });

  it("não destaca nenhuma linha sem hover", () => {
    renderLines();

    for (const button of screen.getAllByRole("button")) {
      expect(button).not.toHaveClass("bg-line/60");
      expect(button).toHaveClass("text-overlay");
    }
  });

  it("mostra números absolutos sem hover", () => {
    renderLines(3);

    expect(screen.getByRole("button", { name: /na linha 1$/ })).toHaveTextContent(/^1$/);
    expect(screen.getByRole("button", { name: /na linha 2$/ })).toHaveTextContent(/^2$/);
    expect(screen.getByRole("button", { name: /na linha 3$/ })).toHaveTextContent(/^3$/);
  });

  it("mostra números relativos durante o hover", () => {
    renderLines(3);

    fireEvent.mouseEnter(screen.getByRole("button", { name: /na linha 3$/ }));

    expect(screen.getByRole("button", { name: /na linha 1$/ })).toHaveTextContent(/^2$/);
    expect(screen.getByRole("button", { name: /na linha 2$/ })).toHaveTextContent(/^1$/);
    expect(screen.getByRole("button", { name: /na linha 3$/ })).toHaveTextContent(/^3$/);
  });

  it("restaura os números absolutos ao sair da gutter", () => {
    renderLines(3);

    const lineThree = screen.getByRole("button", { name: /na linha 3$/ });

    fireEvent.mouseEnter(lineThree);
    fireEvent.mouseLeave(lineThree.parentElement!);

    expect(screen.getByRole("button", { name: /na linha 1$/ })).toHaveTextContent(/^1$/);
    expect(screen.getByRole("button", { name: /na linha 2$/ })).toHaveTextContent(/^2$/);
    expect(screen.getByRole("button", { name: /na linha 3$/ })).toHaveTextContent(/^3$/);
  });

  it("alterna com a tecla b a linha sob o mouse", () => {
    const onToggle = vi.fn();

    render(<LineNumbers count={3} active={new Set()} onToggle={onToggle} />);

    fireEvent.mouseEnter(screen.getByRole("button", { name: /na linha 2$/ }));
    fireEvent.keyDown(window, { key: "b" });

    expect(onToggle).toHaveBeenCalledWith(2);
  });

  it("não faz nada com a tecla b sem hover", () => {
    const onToggle = vi.fn();

    render(<LineNumbers count={3} active={new Set()} onToggle={onToggle} />);

    fireEvent.keyDown(window, { key: "b" });

    expect(onToggle).not.toHaveBeenCalled();
  });

  it("não faz nada quando o mouse sai da gutter", () => {
    const onToggle = vi.fn();

    render(<LineNumbers count={3} active={new Set()} onToggle={onToggle} />);

    const line = screen.getByRole("button", { name: /na linha 2$/ });

    fireEvent.mouseEnter(line);
    fireEvent.mouseLeave(line.parentElement!);
    fireEvent.keyDown(window, { key: "b" });

    expect(onToggle).not.toHaveBeenCalled();
  });

  it("ignora a tecla b dentro de um campo de texto", () => {
    const onToggle = vi.fn();

    render(<LineNumbers count={3} active={new Set()} onToggle={onToggle} />);

    const input = document.createElement("input");

    document.body.append(input);
    fireEvent.mouseEnter(screen.getByRole("button", { name: /na linha 2$/ }));
    fireEvent.keyDown(input, { key: "b" });

    expect(onToggle).not.toHaveBeenCalled();

    input.remove();
  });
});
