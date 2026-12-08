import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { ProjectCard } from "../../components/ProjectCard";
import type { Project } from "../../types/profile";

const project: Project = {
  id: "projeto-1",
  name: "Projeto 1",
  context: "Pessoal",
  kind: "personal",
  summary: "Descrição do projeto",
  stack: ["Python", "FastAPI"],
};

function renderCard(overrides: Partial<Project> = {}): void {
  render(
    <MemoryRouter>
      <ProjectCard project={{ ...project, ...overrides }} />
    </MemoryRouter>,
  );
}

describe("ProjectCard", () => {
  it("renderiza nome, id e descrição", () => {
    renderCard();

    expect(screen.getByRole("heading", { name: "Projeto 1" })).toBeInTheDocument();
    expect(screen.getByText("// projeto-1")).toBeInTheDocument();
    expect(screen.getByText("Descrição do projeto")).toBeInTheDocument();
  });

  it("renderiza a stack", () => {
    renderCard();

    expect(screen.getByText("Python")).toBeInTheDocument();
    expect(screen.getByText("FastAPI")).toBeInTheDocument();
  });

  it("não renderiza lista quando a stack está vazia", () => {
    renderCard({ stack: [] });

    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });
});
