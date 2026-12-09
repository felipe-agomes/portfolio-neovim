import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Directory } from "../../components/Directory";
import type { SidebarItem } from "../../types/ui";

const mockDirectory: SidebarItem = {
  id: "1",
  name: "components",
  type: "directory",
};

describe("Directory", () => {
  it("renderiza o nome do diretório", () => {
    render(<Directory directory={mockDirectory} />);

    expect(screen.getByText("components")).toBeInTheDocument();
  });

  it("inicia fechado (height 0)", () => {
    render(<Directory directory={mockDirectory} />);

    const content = screen.getByText("components").closest("button")!
      .nextElementSibling as HTMLElement;

    expect(content.style.height).toBe("0px");
  });

  it("abre ao clicar no botão", async () => {
    render(<Directory directory={mockDirectory} />);

    await userEvent.click(screen.getByRole("button"));

    const content = screen.getByText("components").closest("button")!
      .nextElementSibling as HTMLElement;

    expect(content.style.height).toBe("auto");
  });

  it("fecha ao clicar duas vezes", async () => {
    render(<Directory directory={mockDirectory} />);

    await userEvent.click(screen.getByRole("button"));
    await userEvent.click(screen.getByRole("button"));

    const content = screen.getByText("components").closest("button")!
      .nextElementSibling as HTMLElement;

    expect(content.style.height).toBe("0px");
  });

  it("inicia aberto quando contém o item selecionado", () => {
    render(<Directory directory={mockDirectory} containsSelected />);

    const content = screen.getByText("components").closest("button")!
      .nextElementSibling as HTMLElement;

    expect(content.style.height).toBe("auto");
  });

  it("abre quando a seleção passa a estar dentro do diretório", () => {
    const { rerender } = render(<Directory directory={mockDirectory} containsSelected={false} />);

    const content = (): HTMLElement =>
      screen.getByText("components").closest("button")!.nextElementSibling as HTMLElement;

    expect(content().style.height).toBe("0px");

    rerender(<Directory directory={mockDirectory} containsSelected />);

    expect(content().style.height).toBe("auto");
  });

  it("exibe ChevronUp quando fechado e ChevronDown quando aberto", async () => {
    render(<Directory directory={mockDirectory} />);

    const button = screen.getByRole("button");
    const svgs = (): NodeListOf<Element> => button.querySelectorAll("svg");

    expect(svgs()).toHaveLength(1);

    const closedSvg = svgs()[0]?.outerHTML ?? "";
    await userEvent.click(button);
    const openSvg = svgs()[0]?.outerHTML ?? "";

    expect(closedSvg).not.toBe(openSvg);
  });

  it("renderiza os filhos quando aberto", async () => {
    render(<Directory directory={mockDirectory}>{[<span key="child">filho.tsx</span>]}</Directory>);

    await userEvent.click(screen.getByRole("button"));

    expect(screen.getByText("filho.tsx")).toBeVisible();
  });

  it("não renderiza filhos quando fechado", () => {
    render(<Directory directory={mockDirectory}>{[<span key="child">filho.tsx</span>]}</Directory>);

    const content = screen.getByText("components").closest("button")!
      .nextElementSibling as HTMLElement;

    expect(content.style.height).toBe("0px");
  });

  it.each([
    { indent: 0, expectedClass: "pl-2" },
    { indent: 1, expectedClass: "pl-6" },
    { indent: 2, expectedClass: "pl-10" },
    { indent: 3, expectedClass: "pl-14" },
  ])("aplica $expectedClass quando indent é $indent", ({ indent, expectedClass }) => {
    render(<Directory directory={mockDirectory} indent={indent as 0 | 1 | 2 | 3} />);

    expect(screen.getByRole("button")).toHaveClass(expectedClass);
  });
});
