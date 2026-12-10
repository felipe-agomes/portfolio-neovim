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

  it("renderiza o link do repositório", () => {
    renderCard({
      links: [
        {
          id: "fastapi-tasks-api-repo",
          label: "Código",
          url: "https://github.com/felipe-agomes/fastapi-tasks-api",
        },
      ],
    });

    expect(screen.getByRole("link", { name: /código/i })).toHaveAttribute(
      "href",
      "https://github.com/felipe-agomes/fastapi-tasks-api",
    );
  });

  it("colore a badge de acordo com o tipo", () => {
    renderCard({ kind: "work" });

    expect(screen.getByText("trabalho")).toHaveClass("text-yellow");
  });

  it("mostra o selo privado em projeto de trabalho sem links", () => {
    renderCard({ kind: "work" });

    expect(screen.getByText("privado")).toHaveClass("text-red");
  });

  it("não mostra o selo em projeto pessoal sem links", () => {
    renderCard({ kind: "personal" });

    expect(screen.queryByText("privado")).not.toBeInTheDocument();
  });
});
