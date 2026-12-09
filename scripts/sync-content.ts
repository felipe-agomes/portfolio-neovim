import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { basename, join } from "node:path";

const repository = process.env.CONTENT_REPO ?? "felipe-agomes/curriculo";
const token = process.env.CONTENT_TOKEN;
const files = [
  "data/profile.yml",
  "data/cv-java.yml",
  "data/cv-python.yml",
  "data/portfolio-java.yml",
  "data/portfolio-python.yml",
];

function keepExisting(reason: string): never {
  console.warn(`${reason} Mantendo os YAMLs existentes.`);
  process.exit(0);
}

function stripSchemaComment(content: string): string {
  return content
    .split("\n")
    .filter((line) => !line.startsWith("# yaml-language-server"))
    .join("\n");
}

function resolveLocalRepository(): string {
  return repository.startsWith("~/")
    ? join(process.env.HOME ?? "", repository.slice(2))
    : repository;
}

async function syncFromLocal(directory: string): Promise<void> {
  for (const file of files) {
    const content = stripSchemaComment(await readFile(join(directory, file), "utf-8"));
    await writeFile(`src/data/${basename(file)}`, content);
    console.log(`copiado: ${basename(file)}`);
  }
}

async function syncFromApi(): Promise<void> {
  if (!token) {
    keepExisting("CONTENT_TOKEN ausente.");
  }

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
      keepExisting(`Falha de rede ao baixar ${file}: ${String(error)}.`);
    }

    if (!response.ok) {
      keepExisting(`Falha ao baixar ${file}: ${response.status} ${response.statusText}.`);
    }

    const content = stripSchemaComment(await response.text());
    await writeFile(`src/data/${basename(file)}`, content);
    console.log(`sincronizado: ${basename(file)}`);
  }
}

await mkdir("src/data", { recursive: true });

const localDirectory = resolveLocalRepository();

if (existsSync(localDirectory)) {
  await syncFromLocal(localDirectory);
} else {
  await syncFromApi();
}
