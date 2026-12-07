import { render, screen } from "@testing-library/react";
import { PageHeader } from "../../components/PageHeader";

describe("PageHeader", () => {
  it("renderiza título e badge com a cor do tom", () => {
    render(<PageHeader title="Skills" badge="~/portfolio/skills.json" tone="green" />);

    expect(screen.getByRole("heading", { name: "Skills" })).toHaveClass("text-green");
    expect(screen.getByText("~/portfolio/skills.json")).toHaveClass("text-green");
  });
});
