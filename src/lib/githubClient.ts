const TOKEN = import.meta.env.VITE_GITHUB_TOKEN;
const USER = import.meta.env.VITE_GITHUB_USER;

const GITHUB_URL = "https://api.github.com/";

async function fetchFileContent(repo: string, path: string) {
  const response = await fetch(
    `${GITHUB_URL}repos/${USER}/${repo}/contents/${path}`,
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        Accept: "application/vnd.github.raw+json",
        "X-GitHub-Api-Version": "2022-11-28",
      },
    },
  );

  return await response.text();
}

async function fetchUserRepos() {
  const response = await fetch(`${GITHUB_URL}user/repos?per_page=100`, {
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${TOKEN}`,
      "X-GitHub-Api-Version": "2022-11-28",
    },
  });

  return await response.json();
}

export { fetchFileContent, fetchUserRepos };
