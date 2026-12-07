import { writeFile } from "node:fs/promises";
import { basename } from "node:path";

const repository = process.env.CONTENT_REPO ?? "felipe-agomes/curriculo";
const token = process.env.CONTENT_TOKEN;
const files = ["data/profile.yml", "data/cv.yml", "data/cv-python.yml"];

if (!token) {
  console.warn("CONTENT_TOKEN ausente: mantendo os YAMLs commitados.");
  process.exit(0);
}

for (const file of files) {
  const response = await fetch(`https://api.github.com/repos/${repository}/contents/${file}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github.raw",
    },
  });

  if (!response.ok) {
    throw new Error(`Falha ao baixar ${file}: ${response.status} ${response.statusText}`);
  }

  const content = (await response.text())
    .split("\n")
    .filter((line) => !line.startsWith("# yaml-language-server"))
    .join("\n");

  await writeFile(`src/data/${basename(file)}`, content);
  console.log(`sincronizado: ${file}`);
}
