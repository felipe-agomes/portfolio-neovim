import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "../../components/Button";

describe("Button", () => {
  it("renderiza o texto", () => {
    render(<Button text="salvar" onClick={vi.fn()} />);

    expect(screen.getByRole("button", { name: "salvar" })).toBeInTheDocument();
  });

  it("chama onClick quando habilitado", async () => {
    const handleClick = vi.fn();
    render(<Button text="salvar" onClick={handleClick} />);

    await userEvent.click(screen.getByRole("button"));

    expect(handleClick).toHaveBeenCalledOnce();
  });

  it("não chama onClick quando desabilitado", async () => {
    const handleClick = vi.fn();
    render(<Button text="salvar" onClick={handleClick} isDisabled />);

    await userEvent.click(screen.getByRole("button"));

    expect(handleClick).not.toHaveBeenCalled();
  });
});
