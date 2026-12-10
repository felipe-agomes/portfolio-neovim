import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";
import { RouteError } from "../../components/RouteError";

function renderError(): void {
  const router = createMemoryRouter(
    [
      {
        path: "/",
        ErrorBoundary: RouteError,
        loader: (): never => {
          throw new Error("boom");
        },
        Component: () => <div>ok</div>,
      },
    ],
    { initialEntries: ["/"] },
  );

  render(<RouterProvider router={router} />);
}

describe("RouteError", () => {
  it("mostra o erro e o atalho de volta", async () => {
    renderError();

    expect(await screen.findByText(/E5108/)).toBeInTheDocument();
    expect(await screen.findByText(/boom/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /about_me\.md/ })).toHaveAttribute("href", "/");
  });
});
