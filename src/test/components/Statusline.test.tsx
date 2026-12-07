import { render, screen } from "@testing-library/react";
import { Statusline } from "../../components/Statusline";

describe("Statusline", () => {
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
});
