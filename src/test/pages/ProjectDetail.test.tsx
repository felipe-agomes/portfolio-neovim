import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";
import { ProjectDetail } from "../../pages/ProjectDetail";

function renderDetail(projectId: string): void {
  const router = createMemoryRouter([{ path: "/projects/:projectId", Component: ProjectDetail }], {
    initialEntries: [`/projects/${projectId}`],
  });

  render(<RouterProvider router={router} />);
}

describe("ProjectDetail", () => {
  it("renderiza as seções de um projeto detalhado", () => {
    renderDetail("bpmn-yaml-editor-python");

    expect(
      screen.getByRole("heading", { name: /Gerenciador de fluxos BPMN/i }),
    ).toBeInTheDocument();
    expect(screen.getByText("// Problema")).toBeInTheDocument();
    expect(screen.getByText("// Solução")).toBeInTheDocument();
    expect(screen.getByText("// Arquitetura")).toBeInTheDocument();
    expect(screen.getByText("// Resultados")).toBeInTheDocument();
    expect(screen.getByText("menos de 1 minuto")).toBeInTheDocument();
  });

  it("renderiza estado de não encontrado", () => {
    renderDetail("nao-existe");

    expect(screen.getByRole("heading", { name: /Project not found/i })).toBeInTheDocument();
    expect(screen.getByText("/* projeto não encontrado */")).toBeInTheDocument();
  });
});
