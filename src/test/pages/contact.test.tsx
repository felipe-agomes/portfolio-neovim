import { render, screen } from "@testing-library/react";
import { Contact } from "../../pages/Contact";
import { profile } from "../../lib/profile";

describe("Contact", () => {
  it("renderiza o formulário", () => {
    render(<Contact />);

    expect(screen.getByRole("heading", { name: /contact/i })).toBeInTheDocument();
    expect(screen.getByLabelText("Your Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Your Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Message")).toBeInTheDocument();
  });

  it("renderiza os links do perfil", () => {
    render(<Contact />);

    for (const link of profile.person.links) {
      expect(screen.getByRole("link", { name: link.label })).toHaveAttribute("href", link.url);
    }
  });
});
