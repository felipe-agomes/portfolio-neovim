import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FileTree } from "../../components/FileTree";
import type { SidebarItem } from "../../types/ui";

const file: SidebarItem = { id: "file", name: "about.md", type: "file" };
const tree: SidebarItem = {
  id: "root",
  name: "portfolio",
  type: "directory",
  children: [file],
};

describe("FileTree", () => {
  it("renderiza diretório e arquivos recursivamente", async () => {
    const handleFileClick = vi.fn();
    render(<FileTree item={tree} onFileClick={handleFileClick} />);

    await userEvent.click(screen.getByText("portfolio"));
    await userEvent.click(await screen.findByText("about.md"));

    expect(handleFileClick).toHaveBeenCalledWith(file);
  });

  it("marca o arquivo selecionado", async () => {
    render(<FileTree item={tree} selectedFileId="file" onFileClick={vi.fn()} />);

    await userEvent.click(screen.getByText("portfolio"));

    const button = await screen.findByRole("button", { name: /about.md/ });
    expect(button).toHaveClass("bg-selected");
  });

  it("abre os diretórios que contêm o arquivo selecionado", async () => {
    render(<FileTree item={tree} selectedFileId="file" onFileClick={vi.fn()} />);

    const rootContent = screen.getByText("portfolio").closest("button")!
      .nextElementSibling as HTMLElement;
    const button = await screen.findByRole("button", { name: /about.md/ });

    expect(rootContent.style.height).toBe("auto");
    expect(button).toHaveClass("bg-selected");
  });
});
