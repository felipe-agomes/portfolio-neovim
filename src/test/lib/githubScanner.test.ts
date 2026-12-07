import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getContentByFile } from "../../lib/githubScanner";
import type { GitHubRepo } from "../../lib/types";

const repos: GitHubRepo[] = [{ name: "portfolio" }, { name: "snake" }];

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

describe("getContentByFile", () => {
  beforeEach(() => {
    vi.stubEnv("VITE_GITHUB_USER", "felipe-agomes");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("mantém apenas repositórios que possuem o arquivo", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockImplementation((url: string) =>
          url.includes("/portfolio/")
            ? Promise.resolve(jsonResponse({ content: btoa('{"name":"portfolio"}') }))
            : Promise.resolve(jsonResponse({ message: "Not Found" }, 404)),
        ),
    );

    const contents = await getContentByFile(repos, "portfolio.json");

    expect(contents).toHaveLength(1);
    expect(contents[0]).toContain("portfolio");
  });

  it("retorna lista vazia quando nenhum repositório tem o arquivo", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse({ message: "Not Found" }, 404)));

    await expect(getContentByFile(repos, "portfolio.json")).resolves.toEqual([]);
  });
});
