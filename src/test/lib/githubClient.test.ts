import { getAllRepos, getFileContent } from "../../lib/githubClient";

it("Should return a repository list", async () => {
  const response = await getAllRepos();

  expect(response.length).toBeGreaterThan(1);
});

it("Should return the file content", async () => {
  const result = await getFileContent("portifolio-neovim", "portfolio.json");

  expect(result).toBeTruthy();
});
