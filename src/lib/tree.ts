import type { SidebarItem } from "../types/ui";

export function findItemById(node: SidebarItem, targetId: string): SidebarItem | undefined {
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

export function findItemByPath(node: SidebarItem, path: string): SidebarItem | undefined {
  if (node.path === path) {
    return node;
  }

  if (node.children) {
    for (const child of node.children) {
      const found = findItemByPath(child, path);

      if (found) {
        return found;
      }
    }
  }

  return undefined;
}

export function findItemTrail(node: SidebarItem, targetId: string): string[] {
  if (node.id === targetId) {
    return [node.name];
  }

  for (const child of node.children ?? []) {
    const trail = findItemTrail(child, targetId);

    if (trail.length > 0) {
      return [node.name, ...trail];
    }
  }

  return [];
}

export function treeContainsId(node: SidebarItem, targetId: string): boolean {
  if (node.id === targetId) {
    return true;
  }

  return (node.children ?? []).some((child) => treeContainsId(child, targetId));
}
