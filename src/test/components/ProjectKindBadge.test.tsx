import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectKindBadge } from "../../components/ProjectKindBadge";

describe("ProjectKindBadge", () => {
  it("colore cada tipo com a sua cor", () => {
    const { rerender } = render(<ProjectKindBadge kind="work" />);

    expect(screen.getByText("trabalho")).toHaveClass("text-yellow");

    rerender(<ProjectKindBadge kind="personal" />);
    expect(screen.getByText("pessoal")).toHaveClass("text-cyan");

    rerender(<ProjectKindBadge kind="open_source" />);
    expect(screen.getByText("open source")).toHaveClass("text-green");
  });
});
