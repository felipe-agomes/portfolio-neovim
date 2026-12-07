import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { User } from "lucide-react";
import { Tab } from "../../components/Tab";
import type { EditorItem } from "../../types/ui";

const mockTab: EditorItem = {
  id: "1",
  name: "index.tsx",
  icon: <User data-testid="file-icon" className="w-4 h-4 text-accent" />,
};

describe("Tab", () => {
  it("renderiza o nome e o ícone da tab", () => {
    render(<Tab tab={mockTab} isSelected={false} onTabClick={vi.fn()} onCloseClick={vi.fn()} />);

    expect(screen.getByText("index.tsx")).toBeInTheDocument();
  });

  it("marca a tab selecionada e aplica os estilos", () => {
    render(<Tab tab={mockTab} isSelected={true} onTabClick={vi.fn()} onCloseClick={vi.fn()} />);

    const tab = screen.getByRole("tab");
    expect(tab).toHaveAttribute("aria-selected", "true");
    expect(tab).toHaveClass("bg-surface", "text-bright", "italic");
  });

  it("aplica estilos de não selecionada", () => {
    render(<Tab tab={mockTab} isSelected={false} onTabClick={vi.fn()} onCloseClick={vi.fn()} />);

    const tab = screen.getByRole("tab");
    expect(tab).toHaveAttribute("aria-selected", "false");
    expect(tab).toHaveClass("bg-tab", "text-dim");
  });

  it("chama onTabClick ao clicar na tab", async () => {
    const handleTabClick = vi.fn();
    render(
      <Tab tab={mockTab} isSelected={false} onTabClick={handleTabClick} onCloseClick={vi.fn()} />,
    );

    await userEvent.click(screen.getByRole("tab"));

    expect(handleTabClick).toHaveBeenCalledOnce();
    expect(handleTabClick).toHaveBeenCalledWith(mockTab);
  });

  it("chama onCloseClick ao clicar no botão de fechar", async () => {
    const handleCloseClick = vi.fn();
    render(
      <Tab tab={mockTab} isSelected={false} onTabClick={vi.fn()} onCloseClick={handleCloseClick} />,
    );

    await userEvent.click(screen.getByRole("button", { name: /fechar index.tsx/i }));

    expect(handleCloseClick).toHaveBeenCalledOnce();
    expect(handleCloseClick).toHaveBeenCalledWith(mockTab);
  });

  it("não propaga o clique do fechar para a tab", async () => {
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

    await userEvent.click(screen.getByRole("button", { name: /fechar index.tsx/i }));

    expect(handleCloseClick).toHaveBeenCalledOnce();
    expect(handleTabClick).not.toHaveBeenCalled();
  });
});
