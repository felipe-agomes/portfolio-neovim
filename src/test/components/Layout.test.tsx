import { render, screen } from "@testing-library/react";
import type { RenderResult } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";
import { Layout } from "../../components/Layout";

function renderLayout(): RenderResult {
  const router = createMemoryRouter(
    [
      {
        path: "/",
        Component: Layout,
        children: [
          { index: true, Component: () => <div>inicio</div> },
          { path: "projects", Component: () => <div>projetos</div> },
          { path: "skills", Component: () => <div>skills</div> },
          { path: "contact", Component: () => <div>contato</div> },
        ],
      },
    ],
    { initialEntries: ["/"] },
  );

  return render(<RouterProvider router={router} />);
}

describe("Layout", () => {
  it("renderiza a árvore lateral, o conteúdo e a statusline", () => {
    renderLayout();

    expect(screen.getByText("inicio")).toBeInTheDocument();
    expect(screen.getByText("portifolio")).toBeInTheDocument();
    expect(screen.getByText("Explorer")).toBeInTheDocument();
  });

  it("navega ao abrir o diretório e clicar no arquivo", async () => {
    const user = userEvent.setup();
    renderLayout();

    await user.click(screen.getByText("portifolio"));
    await user.click(await screen.findByText("projects"));
    await user.click(await screen.findByText("RESUME.md"));

    expect(await screen.findByText("projetos")).toBeInTheDocument();
  });
});
