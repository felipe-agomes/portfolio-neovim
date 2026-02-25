const TOKEN = import.meta.env.GITHUB_TOKEN;
const USER = import.meta.env.GITHUB_USER;
const REPO = import.meta.env.GITHUB_REPO;

const GITHUB_RAW_URL = "https://api.github.com/repos/";

async function tmp() {
  const response = await fetch(
    `${GITHUB_RAW_URL}/${USER}/${REPO}/contents/about_me.md`,
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        Accept: "application/vnd.github.v3.raw", // Isso retorna o conteúdo do arquivo direto, sem o JSON da API
      },
    },
  );

  console.log(response);
}

export { tmp };
