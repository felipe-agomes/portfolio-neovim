import { beforeEach, describe, expect, it } from "vitest";
import { readTabIds, writeTabIds } from "../../lib/tabStorage";

const TAB_STORAGE_KEY = "portfolio-neovim:tabs";

describe("tabStorage", () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  it("grava e lê os ids das tabs", () => {
    writeTabIds(["about", "skills"]);

    expect(sessionStorage.getItem(TAB_STORAGE_KEY)).toBe('["about","skills"]');
    expect(readTabIds()).toEqual(["about", "skills"]);
  });

  it("retorna vazio quando não há nada salvo", () => {
    expect(readTabIds()).toEqual([]);
  });

  it("ignora JSON inválido e valores que não são array", () => {
    sessionStorage.setItem(TAB_STORAGE_KEY, "{invalido");
    expect(readTabIds()).toEqual([]);

    sessionStorage.setItem(TAB_STORAGE_KEY, '{"about":true}');
    expect(readTabIds()).toEqual([]);
  });

  it("filtra itens que não são strings", () => {
    sessionStorage.setItem(TAB_STORAGE_KEY, '["about",1,null,{"id":"skills"},"skills"]');

    expect(readTabIds()).toEqual(["about", "skills"]);
  });
});
