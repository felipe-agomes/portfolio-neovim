import type { GitHubRepo, GitHubFileContent } from "./types";

const GITHUB_URL = "https://api.github.com";

function getHeaders(): HeadersInit {
  const token = import.meta.env.VITE_GITHUB_TOKEN;

  return {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

function getGithubUser(): string {
  return import.meta.env.VITE_GITHUB_USER ?? "";
}

export async function fetchGithub<T>(url: string): Promise<T> {
  const response = await fetch(url, { headers: getHeaders() });

  if (response.status === 403) {
    const resetAt = response.headers.get("x-ratelimit-reset");
    const resetDate = resetAt ? new Date(Number(resetAt) * 1000).toISOString() : "unknown";
    throw new Error(`GitHub rate limit exceeded. Resets at: ${resetDate}`);
  }

  if (response.status === 404) {
    return null as T;
  }

  if (!response.ok) {
    throw new Error(`GitHub API error: ${response.status} ${response.statusText} — ${url}`);
  }

  return response.json() as Promise<T>;
}

export async function getAllRepos(): Promise<GitHubRepo[]> {
  const repos: GitHubRepo[] = [];
  let page = 1;

  while (true) {
    const url = `${GITHUB_URL}/user/repos?per_page=100&page=${page}&sort=updated&affiliation=owner`;
    const batch = await fetchGithub<GitHubRepo[]>(url);

    if (!batch || batch.length === 0) break;

    repos.push(...batch);

    if (batch.length < 100) break;
    page++;
  }

  return repos;
}

export async function getFileContent(name: string, path: string): Promise<string | null> {
  const url = `${GITHUB_URL}/repos/${getGithubUser()}/${name}/contents/${path}`;
  const result = await fetchGithub<GitHubFileContent | null>(url);

  return result?.content ? atob(result.content) : null;
}
