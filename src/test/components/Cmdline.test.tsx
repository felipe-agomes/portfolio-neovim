import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { Mock } from "vitest";
import { describe, expect, it, vi } from "vitest";
import { Cmdline } from "../../components/Cmdline";
import type { SidebarItem } from "../../types/ui";

interface Handlers {
  onClose: Mock<() => void>;
  openFile: Mock<(file: SidebarItem) => void>;
  closeTab: Mock<() => void>;
  closeAll: Mock<() => void>;
  clearBreakpoints: Mock<() => void>;
}

function renderCmdline(handlers: Partial<Handlers> = {}): Handlers {
  const merged: Handlers = {
    onClose: vi.fn<() => void>(),
    openFile: vi.fn<(file: SidebarItem) => void>(),
    closeTab: vi.fn<() => void>(),
    closeAll: vi.fn<() => void>(),
    clearBreakpoints: vi.fn<() => void>(),
    ...handlers,
  };

  render(<Cmdline {...merged} />);

  return merged;
}

describe("Cmdline", () => {
  it("abre com o input focado", async () => {
    renderCmdline();

    const input = screen.getByLabelText(/linha de comando/i);

    await waitFor(() => expect(input).toHaveFocus());
  });

  it("filtra sugestões de arquivos para :e", async () => {
    const user = userEvent.setup();
    renderCmdline();

    await user.type(screen.getByLabelText(/linha de comando/i), "e sk");

    expect(screen.getByRole("button", { name: /skills\.json/ })).toBeInTheDocument();
  });

  it("completa a sugestão com Tab", async () => {
    const user = userEvent.setup();
    renderCmdline();

    const input = screen.getByLabelText(/linha de comando/i);

    await user.type(input, "e skills");
    await user.keyboard("{Tab}");

    expect(input).toHaveValue("e skills.json");
  });

  it("navega e completa comandos com as setas e Tab", async () => {
    const user = userEvent.setup();
    renderCmdline();

    const input = screen.getByLabelText(/linha de comando/i);

    await user.type(input, "q");
    await user.keyboard("{ArrowDown}{Tab}");

    expect(input).toHaveValue("qa");
  });

  it("executa o comando com Enter e fecha", async () => {
    const user = userEvent.setup();
    const handlers = renderCmdline();

    await user.type(screen.getByLabelText(/linha de comando/i), "e skills{Enter}");

    expect(handlers.openFile).toHaveBeenCalledWith(expect.objectContaining({ id: "skills" }));
    expect(handlers.onClose).toHaveBeenCalled();
  });

  it("mostra E492 e continua aberto para comando inválido", async () => {
    const user = userEvent.setup();
    const handlers = renderCmdline();

    await user.type(screen.getByLabelText(/linha de comando/i), "xyz{Enter}");

    expect(screen.getByRole("status")).toHaveTextContent("E492: Not an editor command: xyz");
    expect(handlers.onClose).not.toHaveBeenCalled();
  });

  it("fecha com Escape", async () => {
    const user = userEvent.setup();
    const handlers = renderCmdline();

    await user.click(screen.getByLabelText(/linha de comando/i));
    await user.keyboard("{Escape}");

    expect(handlers.onClose).toHaveBeenCalled();
  });

  it("fecha ao clicar no backdrop", () => {
    const handlers = renderCmdline();

    fireEvent.click(screen.getByTestId("cmdline-backdrop"));

    expect(handlers.onClose).toHaveBeenCalled();
  });

  it("executa ao clicar numa sugestão", async () => {
    const user = userEvent.setup();
    const handlers = renderCmdline();

    await user.type(screen.getByLabelText(/linha de comando/i), "e sk");
    fireEvent.mouseDown(screen.getByRole("button", { name: /skills\.json/ }));

    expect(handlers.openFile).toHaveBeenCalledWith(expect.objectContaining({ id: "skills" }));
    expect(handlers.onClose).toHaveBeenCalled();
  });
});
