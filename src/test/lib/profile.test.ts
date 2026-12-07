import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { loadProfile } from "../../lib/profile";

const PROFILE_YAML = ["name: FELIPE DE ALMEIDA GOMES", "role: Desenvolvedor"].join("\n");

describe("loadProfile", () => {
  beforeEach(() => {
    vi.stubEnv("VITE_GITHUB_USER", "felipe-agomes");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("carrega e converte o profile.yml do repositório curriculo", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ content: btoa(PROFILE_YAML) }), {
        status: 200,
        headers: { "content-type": "application/json" },
      }),
    );

    vi.stubGlobal("fetch", fetchMock);

    const profile = await loadProfile();

    expect(profile.name).toBe("FELIPE DE ALMEIDA GOMES");
    expect(fetchMock.mock.calls[0][0]).toContain("/repos/felipe-agomes/curriculo/contents/");
  });
});
