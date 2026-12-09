import { writeFile } from "node:fs/promises";
import { basename } from "node:path";

const repository = process.env.CONTENT_REPO ?? "felipe-agomes/curriculo";
const token = process.env.CONTENT_TOKEN;
const files = ["data/profile.yml", "data/cv-java.yml", "data/cv-python.yml", "data/portfolio.yml"];

function keepCommitted(reason: string): never {
  console.warn(`${reason} Mantendo os YAMLs commitados.`);
  process.exit(0);
}

if (!token) {
  keepCommitted("CONTENT_TOKEN ausente.");
}

const pending: { name: string; content: string }[] = [];

for (const file of files) {
  let response: Response;

  try {
    response = await fetch(`https://api.github.com/repos/${repository}/contents/${file}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github.raw",
      },
    });
  } catch (error) {
    keepCommitted(`Falha de rede ao baixar ${file}: ${String(error)}.`);
  }

  if (!response.ok) {
    keepCommitted(`Falha ao baixar ${file}: ${response.status} ${response.statusText}.`);
  }

  const content = (await response.text())
    .split("\n")
    .filter((line) => !line.startsWith("# yaml-language-server"))
    .join("\n");

  pending.push({ name: basename(file), content });
}

for (const { name, content } of pending) {
  await writeFile(`src/data/${name}`, content);
  console.log(`sincronizado: ${name}`);
}
