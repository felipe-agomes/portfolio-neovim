import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProjectCard } from "../../components/ProjectCard";

const project = {
  id: "projeto-1",
  name: "Projeto 1",
  content: "Descrição do projeto",
  src: "/test.png",
};

describe("ProjectCard", () => {
  it("renderiza nome, id e descrição", () => {
    render(<ProjectCard {...project} />);

    expect(screen.getByRole("heading", { name: "Projeto 1" })).toBeInTheDocument();
    expect(screen.getByText("// projeto-1")).toBeInTheDocument();
    expect(screen.getByText("Descrição do projeto")).toBeInTheDocument();
  });

  it("não abre link quando não informado", async () => {
    const openSpy = vi.spyOn(window, "open").mockImplementation(() => null);
    render(<ProjectCard {...project} />);

    await userEvent.click(screen.getByRole("button", { name: "view-project" }));

    expect(openSpy).not.toHaveBeenCalled();
    openSpy.mockRestore();
  });

  it("abre o link do projeto em nova aba", async () => {
    const openSpy = vi.spyOn(window, "open").mockImplementation(() => null);
    render(<ProjectCard {...project} viewProjectLink="https://example.com" />);

    await userEvent.click(screen.getByRole("button", { name: "view-project" }));

    expect(openSpy).toHaveBeenCalledWith("https://example.com", "_blank", "noopener,noreferrer");
    openSpy.mockRestore();
  });
});
