import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { JSON_SCHEMA, dump, load } from "js-yaml";
import { resolveCv } from "../src/lib/cv";
import type { CvView } from "../src/types/cv";
import type { Profile } from "../src/types/profile";

const VIEWS = ["cv-java", "cv-python", "portfolio"] as const;

type CvViewKey = (typeof VIEWS)[number];

const requested = process.env.VITE_CV_VIEW;
const view: CvViewKey = VIEWS.includes(requested as CvViewKey)
  ? (requested as CvViewKey)
  : "portfolio";

function parseYaml<T>(content: string, name: string): T {
  const parsed: unknown = load(content, { schema: JSON_SCHEMA });

  if (typeof parsed !== "object" || parsed === null) {
    throw new Error(`${name} inválido`);
  }

  return parsed as T;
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
const viewYaml = await readFile(join("src/data", `${view}.yml`), "utf-8");

const base = parseYaml<Profile>(profileYaml, "profile.yml");
const cv = parseYaml<CvView>(viewYaml, `${view}.yml`);
const resolved = resolveCv(base, cv);
const document = { view, profile: stripInternal({ ...resolved }) };

await mkdir("src/data", { recursive: true });
await writeFile("src/data/resolved.yml", dump(document, { noRefs: true, lineWidth: -1 }));
console.log(`resolvido: ${view} -> src/data/resolved.yml`);
