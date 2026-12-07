import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { About } from "../../app/pages/About";
import { Contact } from "../../app/pages/Contact";
import { Projects } from "../../app/pages/Projects";
import { Skills } from "../../app/pages/Skills";
import { profile } from "../../lib/profile";

describe("páginas", () => {
  const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  it("About renderiza os dados do perfil", () => {
    render(<About />);

    expect(screen.getByRole("heading", { name: /about me/i })).toBeInTheDocument();
    expect(screen.getByText(new RegExp(escapeRegExp(profile.person.name)))).toBeInTheDocument();
    expect(screen.getByText(new RegExp(escapeRegExp(profile.career.headline)))).toBeInTheDocument();
  });

  it("Projects lista os cards e a paginação", () => {
    render(<Projects />);

    expect(screen.getByText("Projeto 1")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "→" })).toBeInTheDocument();
  });

  it("Skills renderiza os grupos de skills", () => {
    render(<Skills />);

    expect(screen.getByRole("heading", { name: /skills/i })).toBeInTheDocument();
  });

  it("Contact renderiza o terminal de contato", () => {
    render(<Contact />);

    expect(screen.getByRole("heading", { name: /contact/i })).toBeInTheDocument();
  });
});
