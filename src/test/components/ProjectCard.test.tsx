import { render, screen } from "@testing-library/react";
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

describe("ProjectCard", () => {
  it("renderiza nome, id e descrição", () => {
    render(<ProjectCard project={project} />);

    expect(screen.getByRole("heading", { name: "Projeto 1" })).toBeInTheDocument();
    expect(screen.getByText("// projeto-1")).toBeInTheDocument();
    expect(screen.getByText("Descrição do projeto")).toBeInTheDocument();
  });

  it("renderiza a stack", () => {
    render(<ProjectCard project={project} />);

    expect(screen.getByText("Python")).toBeInTheDocument();
    expect(screen.getByText("FastAPI")).toBeInTheDocument();
  });

  it("não renderiza lista quando a stack está vazia", () => {
    render(<ProjectCard project={{ ...project, stack: [] }} />);

    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });
});
