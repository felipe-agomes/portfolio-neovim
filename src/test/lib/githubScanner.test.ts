import { getContentByFile } from "../../lib/githubScanner";
import type { GitHubRepo } from "../../lib/types";

it("should filter only portfolio contents", async () => {
  const repos: GitHubRepo[] = [
    { name: "portifolio-neovim" },
    { name: "snake" },
  ];

  const portfolioFiles = await getContentByFile(repos, "portfolio.json");

  expect(portfolioFiles.length).toBe(1);
});
