import type { SidebarItem } from "../app/components/types";

function findItemById(
  node: SidebarItem,
  targetId: string,
): SidebarItem | undefined {
  if (node.id === targetId) {
    return node;
  }

  if (node.children) {
    for (const child of node.children) {
      const found = findItemById(child, targetId);

      if (found) {
        return found;
      }
    }
  }

  return undefined;
}

export { findItemById };
