import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { User } from "lucide-react";
import { File } from "./File";
import type { SidebarItem } from "../../types";

const mockFile: SidebarItem = {
  id: "1",
  name: "index.tsx",
  type: "file",
  icon: <User data-testid="file-icon" className="w-4 h-4 text-[#7aa2f7]" />,
};

describe("File", () => {
  it("renderiza o nome e o ícone do arquivo", () => {
    render(<File file={mockFile} isSelected={false} onClick={vi.fn()} />);

    expect(screen.getByText("index.tsx")).toBeInTheDocument();
    expect(screen.getByTestId("file-icon")).toBeInTheDocument();
  });

  it("aplica bg de selecionado quando isSelected é true", () => {
    render(<File file={mockFile} isSelected={true} onClick={vi.fn()} />);

    expect(screen.getByRole("button")).toHaveClass("bg-[#2f334d]");
  });

  it("não aplica bg de selecionado quando isSelected é false", () => {
    render(<File file={mockFile} isSelected={false} onClick={vi.fn()} />);

    expect(screen.getByRole("button")).not.toHaveClass("bg-[#2f334d]");
  });

  it("chama onClick com o arquivo ao clicar", async () => {
    const handleClick = vi.fn();
    render(<File file={mockFile} isSelected={false} onClick={handleClick} />);

    await userEvent.click(screen.getByRole("button"));

    expect(handleClick).toHaveBeenCalledOnce();
    expect(handleClick).toHaveBeenCalledWith(mockFile);
  });

  it("aplica pl-2 quando indent não é fornecido", () => {
    render(<File file={mockFile} isSelected={false} onClick={vi.fn()} />);

    expect(screen.getByRole("button")).toHaveClass("pl-2");
  });

  it.each([
    { indent: 0, expectedClass: "pl-2" },
    { indent: 1, expectedClass: "pl-6" },
    { indent: 2, expectedClass: "pl-10" },
    { indent: 3, expectedClass: "pl-14" },
  ])(
    "aplica $expectedClass quando indent é $indent",
    ({ indent, expectedClass }) => {
      render(
        <File
          file={mockFile}
          isSelected={false}
          onClick={vi.fn()}
          indent={indent as 0 | 1 | 2 | 3}
        />,
      );

      expect(screen.getByRole("button")).toHaveClass(expectedClass);
    },
  );
});
