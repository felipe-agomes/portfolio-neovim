import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { describe, expect, it } from "vitest";
import { ProjectDetail } from "../../pages/ProjectDetail";

function renderProject(id: string): void {
  render(
    <MemoryRouter initialEntries={[`/projects/${id}`]}>
      <Routes>
        <Route path="/projects/:projectId" element={<ProjectDetail />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("ProjectDetail", () => {
  it("mostra o link do GitHub do fastapi-tasks-api como projeto pessoal", () => {
    renderProject("fastapi-tasks-api");

    expect(screen.getByText("pessoal")).toHaveClass("text-cyan");
    expect(screen.getByRole("link", { name: /código/i })).toHaveAttribute(
      "href",
      "https://github.com/felipe-agomes/fastapi-tasks-api",
    );
  });

  it("mostra o selo privado em projeto de trabalho sem link", () => {
    renderProject("bpmn-yaml-editor-python");

    expect(screen.getByText("privado")).toHaveClass("text-red");
    expect(screen.queryByRole("link", { name: /código/i })).not.toBeInTheDocument();
  });
});
