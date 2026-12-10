import { describe, expect, it } from "vitest";
import { findItemById, findItemByPath, findItemTrail, treeContainsId } from "../../lib/tree";
import type { SidebarItem } from "../../types/ui";

const tree: SidebarItem = {
  id: "root",
  name: "portfolio",
  type: "directory",
  children: [
    { id: "about", name: "about_me.md", type: "file", path: "/" },
    {
      id: "projects",
      name: "projects",
      type: "directory",
      children: [
        { id: "resume", name: "RESUME.md", type: "file", path: "/projects" },
        { id: "p1", name: "p1.md", type: "file", path: "/projects/p1" },
      ],
    },
  ],
};

describe("tree", () => {
  it("encontra itens por id e caminho", () => {
    expect(findItemById(tree, "p1")?.path).toBe("/projects/p1");
    expect(findItemByPath(tree, "/projects")?.id).toBe("resume");
    expect(findItemById(tree, "nao-existe")).toBeUndefined();
    expect(findItemByPath(tree, "/nao-existe")).toBeUndefined();
  });

  it("monta a trilha de nomes até o item", () => {
    expect(findItemTrail(tree, "root")).toEqual(["portfolio"]);
    expect(findItemTrail(tree, "p1")).toEqual(["portfolio", "projects", "p1.md"]);
    expect(findItemTrail(tree, "resume")).toEqual(["portfolio", "projects", "RESUME.md"]);
    expect(findItemTrail(tree, "nao-existe")).toEqual([]);
  });

  it("detecta se um diretório contém o id, inclusive em subpastas", () => {
    expect(treeContainsId(tree, "root")).toBe(true);
    expect(treeContainsId(tree, "p1")).toBe(true);
    expect(treeContainsId(tree.children![1]!, "p1")).toBe(true);
    expect(treeContainsId(tree.children![1]!, "about")).toBe(false);
    expect(treeContainsId(tree.children![0]!, "about")).toBe(true);
  });
});
