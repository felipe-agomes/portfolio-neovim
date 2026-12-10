import { describe, expect, it, vi } from "vitest";
import { fileTree } from "../../config/navigation";
import type { CommandContext } from "../../lib/commands";
import {
  COMMANDS,
  executeCommand,
  flattenFiles,
  getSuggestions,
  parseCommand,
  resolveFile,
} from "../../lib/commands";

function createContext(): CommandContext {
  return {
    openFile: vi.fn(),
    closeTab: vi.fn(),
    closeAll: vi.fn(),
    clearBreakpoints: vi.fn(),
    message: vi.fn(),
  };
}

describe("commands", () => {
  it("lista apenas arquivos da árvore", () => {
    const files = flattenFiles(fileTree);

    expect(files.length).toBeGreaterThan(0);
    expect(files.every((file) => file.type === "file")).toBe(true);
    expect(files.some((file) => file.id === "skills")).toBe(true);
  });

  it("separa nome e argumento", () => {
    expect(parseCommand(":e skills.json")).toEqual({ name: "e", arg: "skills.json" });
    expect(parseCommand("  :  Q  ")).toEqual({ name: "q", arg: "" });
    expect(parseCommand("e about_me.md extra")).toEqual({
      name: "e",
      arg: "about_me.md extra",
    });
  });

  it("resolve arquivo por nome, id ou sem extensão", () => {
    expect(resolveFile("skills")?.id).toBe("skills");
    expect(resolveFile("skills.json")?.id).toBe("skills");
    expect(resolveFile("about")?.id).toBe("about");
    expect(resolveFile("nao-existe")).toBeUndefined();
  });

  it("executa :e abrindo o arquivo", () => {
    const context = createContext();

    expect(executeCommand("e skills", context)).toBe("close");
    expect(context.openFile).toHaveBeenCalledWith(expect.objectContaining({ id: "skills" }));
  });

  it("mostra E484 quando o arquivo não existe", () => {
    const context = createContext();

    expect(executeCommand("e nao-existe", context)).toBe("keep");
    expect(context.message).toHaveBeenCalledWith("E484: Can't open file nao-existe", "error");
    expect(context.openFile).not.toHaveBeenCalled();
  });

  it("mostra E492 para comando desconhecido", () => {
    const context = createContext();

    expect(executeCommand("xyz", context)).toBe("keep");
    expect(context.message).toHaveBeenCalledWith("E492: Not an editor command: xyz", "error");
  });

  it("fecha a tab atual", () => {
    const context = createContext();

    expect(executeCommand("q", context)).toBe("close");
    expect(context.closeTab).toHaveBeenCalled();
  });

  it("fecha todas as tabs", () => {
    const context = createContext();

    expect(executeCommand("qa", context)).toBe("close");
    expect(context.closeAll).toHaveBeenCalled();
  });

  it("limpa os breakpoints do arquivo", () => {
    const context = createContext();

    expect(executeCommand("clear", context)).toBe("close");
    expect(context.clearBreakpoints).toHaveBeenCalled();
  });

  it("salva e mostra help sem fechar", () => {
    const saveContext = createContext();
    const helpContext = createContext();

    expect(executeCommand("w", saveContext)).toBe("close");
    expect(saveContext.message).toHaveBeenCalledWith("arquivo salvo");

    expect(executeCommand("help", helpContext)).toBe("keep");
    expect(helpContext.message).toHaveBeenCalledWith(
      COMMANDS.map((command) => command.name).join("  "),
    );
  });

  it("sugere arquivos para :e e comandos para o resto", () => {
    expect(getSuggestions("e sk").map((suggestion) => suggestion.label)).toContain("skills.json");
    expect(getSuggestions("q").map((suggestion) => suggestion.label)).toContain("q");
    expect(getSuggestions("").length).toBe(COMMANDS.length);
  });
});
