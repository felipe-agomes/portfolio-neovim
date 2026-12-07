import { render, screen } from "@testing-library/react";
import { ProjectCard } from "../../components/ProjectCard";

const project = {
  id: "projeto-1",
  name: "Projeto 1",
  content: "Descrição do projeto",
  stack: ["Python", "FastAPI"],
};

describe("ProjectCard", () => {
  it("renderiza nome, id e descrição", () => {
    render(<ProjectCard {...project} />);

    expect(screen.getByRole("heading", { name: "Projeto 1" })).toBeInTheDocument();
    expect(screen.getByText("// projeto-1")).toBeInTheDocument();
    expect(screen.getByText("Descrição do projeto")).toBeInTheDocument();
  });

  it("renderiza a stack", () => {
    render(<ProjectCard {...project} />);

    expect(screen.getByText("Python")).toBeInTheDocument();
    expect(screen.getByText("FastAPI")).toBeInTheDocument();
  });

  it("não renderiza lista quando a stack está vazia", () => {
    render(<ProjectCard {...project} stack={[]} />);

    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });
});
