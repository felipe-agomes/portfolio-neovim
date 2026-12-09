import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { JSON_SCHEMA, dump, load } from "js-yaml";
import { mergeViews, resolveCv } from "../src/lib/cv";
import type { CvView } from "../src/types/cv";
import type { Profile } from "../src/types/profile";

const VIEW_PREFIX = "portfolio-";
const DEFAULT_VIEW = "portfolio-python";

const requested = process.env.VITE_PORTFOLIO_VIEW ?? DEFAULT_VIEW;

if (!requested.startsWith(VIEW_PREFIX)) {
  throw new Error(
    `VITE_PORTFOLIO_VIEW deve ser uma view ${VIEW_PREFIX}*, recebido '${requested}'.`,
  );
}

const view = requested;

function parseYaml<T>(content: string, name: string): T {
  const parsed: unknown = load(content, { schema: JSON_SCHEMA });

  if (typeof parsed !== "object" || parsed === null) {
    throw new Error(`${name} inválido`);
  }

  return parsed as T;
}

async function readView(name: string): Promise<CvView> {
  const content = await readFile(join("src/data", `${name}.yml`), "utf-8");

  return parseYaml<CvView>(content, `${name}.yml`);
}

function stripInternal(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(stripInternal);
  }

  if (typeof value === "object" && value !== null) {
    const entries = Object.entries(value as Record<string, unknown>)
      .filter(([key]) => key !== "notes")
      .map(([key, item]) => [key, stripInternal(item)]);

    return Object.fromEntries(entries);
  }

  return value;
}

const profileYaml = await readFile("src/data/profile.yml", "utf-8");
const base = parseYaml<Profile>(profileYaml, "profile.yml");

let cv = await readView(view);

if (cv.extends) {
  if (!cv.extends.startsWith("cv-")) {
    throw new Error(`${view}.yml: extends deve apontar para uma view cv-*.`);
  }

  const parent = await readView(cv.extends);

  if (parent.extends) {
    throw new Error(`${cv.extends}.yml: a base de extends não pode estender outra view.`);
  }

  cv = mergeViews(parent, cv);
}

const resolved = resolveCv(base, cv);
const document = { view, profile: stripInternal({ ...resolved }) };

await mkdir("src/data", { recursive: true });
await writeFile("src/data/resolved.yml", dump(document, { noRefs: true, lineWidth: -1 }));
console.log(`resolvido: ${view} -> src/data/resolved.yml`);
