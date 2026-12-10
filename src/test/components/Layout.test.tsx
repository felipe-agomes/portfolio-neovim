import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { RenderResult } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router";
import { beforeEach, describe, expect, it } from "vitest";
import { Layout } from "../../components/Layout";

function renderLayout(initialEntry = "/"): RenderResult {
  const router = createMemoryRouter(
    [
      {
        path: "/",
        Component: Layout,
        children: [
          { index: true, Component: () => <div>inicio</div> },
          { path: "experience", Component: () => <div>experiencia</div> },
          { path: "projects", Component: () => <div>projetos</div> },
          { path: "skills", Component: () => <div>skills</div> },
          { path: "contact", Component: () => <div>contato</div> },
        ],
      },
    ],
    { initialEntries: [initialEntry] },
  );

  return render(<RouterProvider router={router} />);
}

describe("Layout", () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  it("renderiza a árvore lateral, o conteúdo e a statusline", () => {
    renderLayout();

    expect(screen.getByText("inicio")).toBeInTheDocument();
    expect(screen.getByText("portifolio")).toBeInTheDocument();
    expect(screen.getByText("Explorer")).toBeInTheDocument();
  });

  it("navega ao abrir o diretório e clicar no arquivo", async () => {
    const user = userEvent.setup();
    renderLayout();

    await user.click(screen.getByText("portifolio"));
    await user.click(await screen.findByText("projects"));
    await user.click(await screen.findByText("RESUME.md"));

    expect(await screen.findByText("projetos")).toBeInTheDocument();
  });

  it("navega ao clicar em cada arquivo da sidebar", async () => {
    const user = userEvent.setup();
    renderLayout();

    await user.click(screen.getByText("portifolio"));

    await user.click(await screen.findByRole("button", { name: /^about_me\.md$/ }));
    expect(await screen.findByText("inicio")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /^experience\.md$/ }));
    expect(await screen.findByText("experiencia")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /^skills\.json$/ }));
    expect(await screen.findByText("skills")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /^contact\.sh$/ }));
    expect(await screen.findByText("contato")).toBeInTheDocument();
  });

  it("sincroniza a tab com a URL inicial", () => {
    renderLayout("/skills");

    expect(screen.getByText("skills")).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /skills.json/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  it("restaura as tabs após recarregar", async () => {
    const user = userEvent.setup();
    const first = renderLayout();

    await user.click(screen.getByText("portifolio"));
    await user.click(await screen.findByText("projects"));
    await user.click(await screen.findByText("RESUME.md"));

    expect(await screen.findByRole("tab", { name: /RESUME.md/ })).toBeInTheDocument();

    first.unmount();
    renderLayout();

    expect(screen.getByRole("tab", { name: /about_me\.md/ })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /RESUME.md/ })).toBeInTheDocument();
  });

  it("não restaura uma tab fechada", async () => {
    const user = userEvent.setup();
    const first = renderLayout();

    await user.click(screen.getByText("portifolio"));
    await user.click(await screen.findByText("projects"));
    await user.click(await screen.findByText("RESUME.md"));

    await user.click(screen.getByRole("button", { name: /fechar RESUME.md/i }));

    first.unmount();
    renderLayout();

    expect(screen.queryByRole("tab", { name: /RESUME.md/ })).not.toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /about_me\.md/ })).toBeInTheDocument();
  });

  it("ignora ids desconhecidos ao restaurar as tabs", () => {
    sessionStorage.setItem(
      "portfolio-neovim:tabs",
      JSON.stringify(["nao-existe", "skills", "projects"]),
    );

    renderLayout();

    expect(screen.getByRole("tab", { name: /skills.json/ })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /about_me\.md/ })).toBeInTheDocument();
    expect(screen.queryByRole("tab", { name: /nao-existe/ })).not.toBeInTheDocument();
    expect(screen.queryByRole("tab", { name: /^projects$/ })).not.toBeInTheDocument();
  });

  it("mostra o caminho completo do arquivo na statusline", () => {
    renderLayout("/skills");

    expect(screen.getByText("~/portfolio/skills.json")).toBeInTheDocument();
  });

  it("usa a scrollbar customizada no editor e na sidebar", () => {
    renderLayout();

    expect(screen.getByTestId("editor-scroll")).toHaveClass("vim-scrollbar");
    expect(screen.getByTestId("sidebar")).toHaveClass("vim-scrollbar");
  });

  it("atualiza o percentual da statusline conforme o scroll", () => {
    renderLayout();

    const scroller = screen.getByTestId("editor-scroll");

    Object.defineProperty(scroller, "scrollHeight", { value: 1_000, configurable: true });
    Object.defineProperty(scroller, "clientHeight", { value: 500, configurable: true });
    scroller.scrollTop = 250;

    fireEvent.scroll(scroller);

    expect(screen.getByTestId("status-percent")).toHaveTextContent("50%");
    expect(screen.getByText("Ln 11, Col 1")).toBeInTheDocument();
  });

  it("marca e desmarca breakpoint com hover e a tecla b", () => {
    renderLayout();

    const lineTwo = screen.getByRole("button", { name: /na linha 2$/ });

    fireEvent.mouseEnter(lineTwo);
    fireEvent.keyDown(window, { key: "b" });
    expect(lineTwo).toHaveAttribute("aria-pressed", "true");

    fireEvent.keyDown(window, { key: "b" });
    expect(lineTwo).toHaveAttribute("aria-pressed", "false");
  });

  it("mantém breakpoints por arquivo ao navegar", async () => {
    const user = userEvent.setup();

    renderLayout("/skills");

    const lineOne = (): HTMLElement => screen.getByRole("button", { name: /na linha 1$/ });

    fireEvent.mouseEnter(lineOne());
    fireEvent.keyDown(window, { key: "b" });
    expect(lineOne()).toHaveAttribute("aria-pressed", "true");

    await user.click(screen.getByRole("button", { name: /^experience\.md$/ }));
    expect(lineOne()).toHaveAttribute("aria-pressed", "false");

    await user.click(screen.getByRole("button", { name: /^skills\.json$/ }));
    expect(lineOne()).toHaveAttribute("aria-pressed", "true");
  });

  it("abre o cmdline com : e navega com :e", async () => {
    const user = userEvent.setup();

    renderLayout();

    fireEvent.keyDown(window, { key: ":" });

    const input = await screen.findByLabelText(/linha de comando/i);

    expect(screen.getByTestId("status-mode")).toHaveTextContent("COMMAND");

    await user.type(input, "e skills{Enter}");

    expect(await screen.findByText("skills")).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /skills.json/ })).toBeInTheDocument();
    expect(screen.queryByLabelText(/linha de comando/i)).not.toBeInTheDocument();
  });

  it("fecha o cmdline com Escape", async () => {
    const user = userEvent.setup();

    renderLayout();

    fireEvent.keyDown(window, { key: ":" });
    const input = await screen.findByLabelText(/linha de comando/i);

    await user.click(input);
    await user.keyboard("{Escape}");

    await waitFor(() =>
      expect(screen.queryByLabelText(/linha de comando/i)).not.toBeInTheDocument(),
    );
    expect(screen.getByTestId("status-mode")).toHaveTextContent("NORMAL");
  });

  it("atualiza o título do documento com o arquivo da rota", () => {
    renderLayout("/skills");

    expect(document.title).toContain("skills.json");
    expect(document.title).toContain("Felipe de Almeida Gomes");
  });

  it("abre a árvore e destaca about_me ao entrar na raiz", () => {
    renderLayout("/");

    const about = screen.getByRole("button", { name: /^about_me\.md$/ });
    const root = screen.getByText("portifolio").closest("button")!
      .nextElementSibling as HTMLElement;

    expect(root.style.height).toBe("auto");
    expect(about).toHaveClass("bg-selected");
  });

  it("abre a árvore e destaca skills após recarregar em /skills", () => {
    renderLayout("/skills");

    const skills = screen.getByRole("button", { name: /^skills\.json$/ });
    const root = screen.getByText("portifolio").closest("button")!
      .nextElementSibling as HTMLElement;

    expect(root.style.height).toBe("auto");
    expect(skills).toHaveClass("bg-selected");
  });

  it("abre e fecha a tab do arquivo", async () => {
    const user = userEvent.setup();
    renderLayout();

    await user.click(screen.getByText("portifolio"));
    await user.click(await screen.findByText("projects"));
    await user.click(await screen.findByText("RESUME.md"));

    expect(await screen.findByRole("tab", { name: /RESUME.md/ })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /fechar RESUME.md/i }));

    expect(screen.queryByRole("tab", { name: /RESUME.md/ })).not.toBeInTheDocument();
  });
});
