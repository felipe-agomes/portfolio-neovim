import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Tab } from "./Tab";
import type { TabItem } from "../../types";
import { User } from "lucide-react";

const mockTab: TabItem = {
  id: "1",
  name: "index.tsx",
  icon: <User data-testid="file-icon" className="w-4 h-4 text-[#7aa2f7]" />,
};

describe("Tab", () => {
  it("renderiza o nome e o ícone da tab", () => {
    render(
      <Tab
        tab={mockTab}
        isSelected={false}
        onTabClick={vi.fn()}
        onCloseClick={vi.fn()}
      />,
    );

    expect(screen.getByText("index.tsx")).toBeInTheDocument();
  });

  it("aplica estilos de selecionada quando isSelected é true", () => {
    render(
      <Tab
        tab={mockTab}
        isSelected={true}
        onTabClick={vi.fn()}
        onCloseClick={vi.fn()}
      />,
    );

    const button = screen.getByRole("button");
    expect(button).toHaveClass("bg-[#222436]", "text-[#c8d3f5]", "italic");
  });

  it("aplica estilos de não selecionada quando isSelected é false", () => {
    render(
      <Tab
        tab={mockTab}
        isSelected={false}
        onTabClick={vi.fn()}
        onCloseClick={vi.fn()}
      />,
    );

    const button = screen.getByRole("button");
    expect(button).toHaveClass("bg-[#191b28]", "text-[#636da6]");
  });

  it("chama onTabClick com a tab ao clicar no botão", async () => {
    const handleTabClick = vi.fn();
    render(
      <Tab
        tab={mockTab}
        isSelected={false}
        onTabClick={handleTabClick}
        onCloseClick={vi.fn()}
      />,
    );

    await userEvent.click(screen.getByRole("button"));

    expect(handleTabClick).toHaveBeenCalledOnce();
    expect(handleTabClick).toHaveBeenCalledWith(mockTab);
  });

  it("chama onCloseClick com a tab ao clicar no ícone X", async () => {
    const handleCloseClick = vi.fn();
    render(
      <Tab
        tab={mockTab}
        isSelected={false}
        onTabClick={vi.fn()}
        onCloseClick={handleCloseClick}
      />,
    );

    await userEvent.click(screen.getByTestId("tab-close"));

    expect(handleCloseClick).toHaveBeenCalledOnce();
    expect(handleCloseClick).toHaveBeenCalledWith(mockTab);
  });

  it("não chama onTabClick ao clicar no X (stopPropagation)", async () => {
    const handleTabClick = vi.fn();
    const handleCloseClick = vi.fn();
    render(
      <Tab
        tab={mockTab}
        isSelected={false}
        onTabClick={handleTabClick}
        onCloseClick={handleCloseClick}
      />,
    );

    await userEvent.click(screen.getByTestId("tab-close"));

    expect(handleCloseClick).toHaveBeenCalledOnce();
    expect(handleTabClick).not.toHaveBeenCalled();
  });
});
