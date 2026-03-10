import { getFileContent } from "./githubClient";
import type { GitHubRepo } from "./types";

export async function getContentByFile(repos: GitHubRepo[], file: string) {
  const portfolioFiles = [];
  for (const repo of repos) {
    const content = await getFileContent(repo.name, file);

    if (content) portfolioFiles.push(content);
  }

  return portfolioFiles;
}
