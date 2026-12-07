/**
 * Testes de integração reais contra a API do GitHub.
 *
 * Executam apenas com VITE_INTEGRATION=1 e exigem VITE_GITHUB_USER
 * (e VITE_GITHUB_TOKEN para o endpoint autenticado):
 *
 *   bun run test:integration
 */
import { describe, expect, it } from "vitest";
import { getAllRepos } from "../../lib/githubClient";
import { loadProfile } from "../../lib/profile";

const integrationEnabled = import.meta.env.VITE_INTEGRATION === "1";

describe.skipIf(!integrationEnabled)("integração com a API do GitHub", () => {
  it("lista os repositórios do usuário", async () => {
    const repos = await getAllRepos();

    expect(repos.length).toBeGreaterThan(0);
  }, 30_000);

  it("carrega o profile.yml real do curriculo", async () => {
    const profile = await loadProfile();

    expect(profile.name).toBeTruthy();
  }, 30_000);
});
