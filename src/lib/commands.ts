import { fileTree } from "../config/navigation";
import type { SidebarItem } from "../types/ui";

export type MessageTone = "info" | "error";
export type CommandOutcome = "close" | "keep";

export interface CommandContext {
  openFile: (file: SidebarItem) => void;
  closeTab: () => void;
  closeAll: () => void;
  clearBreakpoints: () => void;
  message: (text: string, tone?: MessageTone) => void;
}

export interface CommandDefinition {
  name: string;
  aliases: string[];
  description: string;
  takesArg: boolean;
  keepOpen: boolean;
  run: (arg: string, context: CommandContext) => CommandOutcome | void;
}

export interface ParsedCommand {
  name: string;
  arg: string;
}

export interface Suggestion {
  value: string;
  label: string;
  hint: string;
}

export function flattenFiles(node: SidebarItem): SidebarItem[] {
  if (node.type === "file") {
    return [node];
  }

  return (node.children ?? []).flatMap(flattenFiles);
}

function normalizeFile(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/^~\//, "")
    .replace(/\.(md|json|sh)$/, "");
}

export function resolveFile(query: string): SidebarItem | undefined {
  const normalized = normalizeFile(query);

  if (!normalized) {
    return undefined;
  }

  const files = flattenFiles(fileTree);
  const isPath = query.trim().startsWith("/");

  return (
    files.find((file) => normalizeFile(file.name) === normalized) ??
    files.find((file) => normalizeFile(file.id) === normalized) ??
    (isPath
      ? files.find((file) => file.path?.toLowerCase() === query.trim().toLowerCase())
      : undefined) ??
    files.find((file) => normalizeFile(file.name).includes(normalized)) ??
    files.find((file) => normalizeFile(file.id).includes(normalized))
  );
}

export const COMMANDS: CommandDefinition[] = [
  {
    name: "e",
    aliases: ["edit"],
    description: "abrir um arquivo",
    takesArg: true,
    keepOpen: false,
    run: (arg, context): CommandOutcome | void => {
      const file = resolveFile(arg);

      if (!file?.path) {
        context.message(`E484: Can't open file ${arg}`, "error");
        return "keep";
      }

      context.openFile(file);
    },
  },
  {
    name: "q",
    aliases: ["quit", "bd"],
    description: "fechar a tab atual",
    takesArg: false,
    keepOpen: false,
    run: (_arg, context): void => context.closeTab(),
  },
  {
    name: "qa",
    aliases: ["qall"],
    description: "fechar todas as tabs",
    takesArg: false,
    keepOpen: false,
    run: (_arg, context): void => context.closeAll(),
  },
  {
    name: "w",
    aliases: ["write"],
    description: "salvar o arquivo",
    takesArg: false,
    keepOpen: false,
    run: (_arg, context): void => context.message("arquivo salvo"),
  },
  {
    name: "help",
    aliases: ["h"],
    description: "listar os comandos",
    takesArg: false,
    keepOpen: true,
    run: (_arg, context): void => {
      context.message(COMMANDS.map((command) => command.name).join("  "));
    },
  },
  {
    name: "clear",
    aliases: ["breakpoints"],
    description: "limpar os breakpoints do arquivo",
    takesArg: false,
    keepOpen: false,
    run: (_arg, context): void => context.clearBreakpoints(),
  },
];

export function parseCommand(line: string): ParsedCommand {
  const trimmed = line.trim().replace(/^:/, "").trim();
  const [name = "", ...rest] = trimmed.split(/\s+/);

  return { name: name.toLowerCase(), arg: rest.join(" ").trim() };
}

export function findCommand(name: string): CommandDefinition | undefined {
  const lowered = name.toLowerCase();

  return COMMANDS.find((command) => command.name === lowered || command.aliases.includes(lowered));
}

export function executeCommand(line: string, context: CommandContext): CommandOutcome {
  const { name, arg } = parseCommand(line);

  if (!name) {
    return "close";
  }

  const command = findCommand(name);

  if (!command) {
    context.message(`E492: Not an editor command: ${name}`, "error");
    return "keep";
  }

  if (command.takesArg && !arg) {
    context.message(`E471: Argument required: ${command.name}`, "error");
    return "keep";
  }

  const outcome = command.run(arg, context);

  return outcome ?? (command.keepOpen ? "keep" : "close");
}

export function getSuggestions(input: string): Suggestion[] {
  const { name, arg } = parseCommand(input);

  if (name === "e" || name === "edit") {
    const query = normalizeFile(arg);

    return flattenFiles(fileTree)
      .filter(
        (file) =>
          query.length === 0 ||
          normalizeFile(file.name).includes(query) ||
          file.id.toLowerCase().includes(query),
      )
      .map((file) => ({
        value: `e ${file.name}`,
        label: file.name,
        hint: "arquivo",
      }));
  }

  return COMMANDS.filter(
    (command) =>
      name.length === 0 ||
      command.name.startsWith(name) ||
      command.aliases.some((alias) => alias.startsWith(name)),
  ).map((command) => ({
    value: command.name,
    label: command.name,
    hint: command.description,
  }));
}
