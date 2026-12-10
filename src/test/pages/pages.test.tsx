import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { About } from "../../pages/About";
import { Contact } from "../../pages/Contact";
import { Experience } from "../../pages/Experience";
import { NotFound } from "../../pages/NotFound";
import { Projects } from "../../pages/Projects";
import { Skills } from "../../pages/Skills";
import { profile } from "../../lib/profile";

describe("páginas", () => {
  const escapeRegExp = (value: string): string => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  it("About renderiza os dados do perfil", () => {
    render(<About />);

    expect(screen.getByRole("heading", { name: /about me/i })).toBeInTheDocument();
    expect(screen.getByText(new RegExp(escapeRegExp(profile.person.name)))).toBeInTheDocument();
    expect(screen.getByText(new RegExp(escapeRegExp(profile.career.headline)))).toBeInTheDocument();
  });

  it("Experience lista a experiência profissional", () => {
    render(<Experience />);

    expect(screen.getByRole("heading", { name: /^experience$/i })).toBeInTheDocument();
    expect(
      screen.getAllByText(new RegExp(profile.experience[0]?.company ?? "")).length,
    ).toBeGreaterThan(0);
  });

  it("Projects lista os cards e a paginação", () => {
    render(
      <MemoryRouter>
        <Projects />
      </MemoryRouter>,
    );

    expect(screen.getByText(profile.projects[0]?.name ?? "")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /próxima página/i })).toBeInTheDocument();
  });

  it("Projects usa duas colunas mesmo com número ímpar de cards", () => {
    render(
      <MemoryRouter>
        <Projects />
      </MemoryRouter>,
    );

    const grid = screen.getByTestId("project-grid");

    expect(grid).toHaveClass("grid", "grid-cols-1", "sm:grid-cols-2");
    expect(grid).not.toHaveClass("justify-center");
  });

  it("Skills renderiza os grupos de skills", () => {
    render(<Skills />);

    expect(screen.getByRole("heading", { name: /skills/i })).toBeInTheDocument();
  });

  it("Skills mantém a indentação do JSON sem deslocar as chaves", () => {
    render(<Skills />);

    const group = screen.getByTestId("skill-group-python");

    expect(group).toHaveClass("pl-6");
    expect(group).not.toHaveClass("-mx-8");
    expect(group).not.toHaveClass("px-8");

    const items = screen.getByText(/"Python"/).parentElement;
    expect(items).toHaveClass("pl-6", "flex", "flex-wrap");
  });

  it("Contact renderiza o terminal de contato", () => {
    render(<Contact />);

    expect(screen.getByRole("heading", { name: /contact/i })).toBeInTheDocument();
  });

  it("NotFound mostra o erro e o atalho para about_me", () => {
    render(
      <MemoryRouter>
        <NotFound />
      </MemoryRouter>,
    );

    expect(screen.getByText(/E484/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /about_me\.md/ })).toHaveAttribute("href", "/");
  });
});
