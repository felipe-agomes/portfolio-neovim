import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Tabline } from "../../components/Tabline";
import type { EditorItem } from "../../types/ui";

const tabs: EditorItem[] = [
  { id: "about", name: "about_me.md" },
  { id: "projects", name: "RESUME.md" },
];

describe("Tabline", () => {
  it("renderiza uma tab para cada item", () => {
    render(
      <Tabline tabs={tabs} selectedTabId="about" onTabClick={vi.fn()} onCloseClick={vi.fn()} />,
    );

    expect(screen.getAllByRole("tab")).toHaveLength(2);
    expect(screen.getByRole("tab", { name: /about_me.md/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  it("esconde a barra de rolagem horizontal", () => {
    const { container } = render(
      <Tabline tabs={tabs} onTabClick={vi.fn()} onCloseClick={vi.fn()} />,
    );

    expect(container.firstElementChild).toHaveClass("no-scrollbar");
  });

  it("repassa o clique na tab", async () => {
    const handleTabClick = vi.fn();
    render(<Tabline tabs={tabs} onTabClick={handleTabClick} onCloseClick={vi.fn()} />);

    await userEvent.click(screen.getByRole("tab", { name: /RESUME.md/ }));

    expect(handleTabClick).toHaveBeenCalledWith(tabs[1]);
  });

  it("repassa o fechamento", async () => {
    const handleCloseClick = vi.fn();
    render(<Tabline tabs={tabs} onTabClick={vi.fn()} onCloseClick={handleCloseClick} />);

    await userEvent.click(screen.getByRole("button", { name: /fechar RESUME.md/i }));

    expect(handleCloseClick).toHaveBeenCalledWith(tabs[1]);
  });
});
