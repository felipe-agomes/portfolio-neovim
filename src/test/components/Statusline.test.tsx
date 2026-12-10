import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Statusline } from "../../components/Statusline";

describe("Statusline", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renderiza branch, encoding e shell", () => {
    render(<Statusline />);

    expect(screen.getByText("main")).toBeInTheDocument();
    expect(screen.getByText("UTF-8")).toBeInTheDocument();
    expect(screen.getByText("neovim")).toBeInTheDocument();
    expect(screen.getByText("NORMAL")).toBeInTheDocument();
  });

  it("mostra o tipo do arquivo selecionado", () => {
    render(<Statusline item={{ id: "about", name: "about_me.md" }} />);

    expect(screen.getByText("about_me.md")).toBeInTheDocument();
    expect(screen.getByText("markdown")).toBeInTheDocument();
  });

  it("usa o tipo padrão quando não reconhece a extensão", () => {
    render(<Statusline item={{ id: "x", name: "arquivo.xyz" }} />);

    expect(screen.getByText("projeto")).toBeInTheDocument();
  });

  it("mostra o caminho completo, o percentual e a linha", () => {
    render(
      <Statusline
        item={{ id: "skills", name: "skills.json" }}
        path="~/portfolio/skills.json"
        viewport={{ percent: 42, line: 12 }}
      />,
    );

    expect(screen.getByText("~/portfolio/skills.json")).toBeInTheDocument();
    expect(screen.getByTestId("status-percent")).toHaveTextContent("42%");
    expect(screen.getByText("Ln 12, Col 1")).toBeInTheDocument();
  });

  it("renderiza os diagnósticos configurados", () => {
    render(<Statusline />);

    const statusline = screen.getByTestId("statusline");

    expect(statusline).toHaveTextContent("0");
    expect(statusline.textContent).toMatch(/0.*0/);
  });

  it("aponta os segmentos clicáveis para os links externos", () => {
    render(<Statusline />);

    expect(screen.getByRole("link", { name: /main/i })).toHaveAttribute(
      "href",
      "https://github.com/felipe-agomes/portfolio-neovim",
    );
    expect(screen.getByRole("link", { name: /neovim/i })).toHaveAttribute(
      "href",
      "https://neovim.io",
    );
  });

  it("copia o caminho do arquivo ao clicar", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    const user = userEvent.setup();

    vi.stubGlobal("navigator", { ...navigator, clipboard: { writeText } });

    render(
      <Statusline item={{ id: "skills", name: "skills.json" }} path="~/portfolio/skills.json" />,
    );

    await user.click(screen.getByRole("button", { name: /copiar caminho/i }));

    expect(writeText).toHaveBeenCalledWith("~/portfolio/skills.json");
    expect(await screen.findByText("copiado!")).toBeInTheDocument();

    vi.unstubAllGlobals();
  });

  it("muda o modo conforme o foco", async () => {
    const user = userEvent.setup();

    render(
      <>
        <input aria-label="campo" />
        <Statusline />
      </>,
    );

    await user.click(screen.getByRole("textbox", { name: "campo" }));
    expect(screen.getByTestId("status-mode")).toHaveTextContent("INSERT");

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.getByTestId("status-mode")).toHaveTextContent("INSERT");
  });

  it("usa o modo forçado quando o cmdline está aberto", () => {
    render(<Statusline modeOverride="COMMAND" />);

    expect(screen.getByTestId("status-mode")).toHaveTextContent("COMMAND");
  });

  it("entra em VISUAL quando há texto selecionado", () => {
    vi.spyOn(document, "getSelection").mockReturnValue({
      toString: () => "trecho",
    } as unknown as Selection);

    render(<Statusline />);

    fireEvent(document, new Event("selectionchange"));

    expect(screen.getByTestId("status-mode")).toHaveTextContent("VISUAL");
  });
});
