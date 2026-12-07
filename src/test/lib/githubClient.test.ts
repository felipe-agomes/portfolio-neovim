import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getAllRepos, getFileContent } from "../../lib/githubClient";

function jsonResponse(body: unknown, init: ResponseInit = {}) {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { "content-type": "application/json" },
    ...init,
  });
}

describe("getAllRepos", () => {
  beforeEach(() => {
    vi.stubEnv("VITE_GITHUB_USER", "felipe-agomes");
    vi.stubEnv("VITE_GITHUB_TOKEN", "");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("pagina até receber menos de 100 repositórios", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        jsonResponse(Array.from({ length: 100 }, (_, index) => ({ name: `repo-${index}` }))),
      )
      .mockResolvedValueOnce(jsonResponse([{ name: "ultimo" }]));

    vi.stubGlobal("fetch", fetchMock);

    const repos = await getAllRepos();

    expect(repos).toHaveLength(101);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock.mock.calls[1][0]).toContain("page=2");
  });

  it("não envia Authorization quando não há token", async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse([]));

    vi.stubGlobal("fetch", fetchMock);

    await getAllRepos();

    const init = fetchMock.mock.calls[0][1] as RequestInit;
    expect(init.headers).not.toHaveProperty("Authorization");
  });

  it("envia Authorization quando há token", async () => {
    vi.stubEnv("VITE_GITHUB_TOKEN", "token-de-teste");
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse([]));

    vi.stubGlobal("fetch", fetchMock);

    await getAllRepos();

    const init = fetchMock.mock.calls[0][1] as RequestInit;
    expect(init.headers).toMatchObject({ Authorization: "Bearer token-de-teste" });
  });
});

describe("getFileContent", () => {
  beforeEach(() => {
    vi.stubEnv("VITE_GITHUB_USER", "felipe-agomes");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("decodifica o conteúdo base64 do arquivo", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(jsonResponse({ content: btoa("name: Felipe") })),
    );

    const content = await getFileContent("curriculo", "profile.yml");

    expect(content).toBe("name: Felipe");
  });

  it("retorna null quando o arquivo não existe", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(jsonResponse({ message: "Not Found" }, { status: 404 })),
    );

    await expect(getFileContent("curriculo", "inexistente.yml")).resolves.toBeNull();
  });

  it("lança erro com a data de reset ao estourar o rate limit", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response("", {
          status: 403,
          headers: { "x-ratelimit-reset": "1700000000" },
        }),
      ),
    );

    await expect(getFileContent("curriculo", "profile.yml")).rejects.toThrow(
      /GitHub rate limit exceeded/,
    );
  });

  it("lança erro para respostas inesperadas", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response("", { status: 500, statusText: "Server Error" })),
    );

    await expect(getFileContent("curriculo", "profile.yml")).rejects.toThrow(
      /GitHub API error: 500/,
    );
  });
});
