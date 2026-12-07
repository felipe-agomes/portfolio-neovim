import { JSON_SCHEMA, load } from "js-yaml";
import profileYaml from "../data/profile.yml?raw";
import type { Profile } from "./types";

/**
 * Perfil embutido no build a partir de `src/data/profile.yml`.
 *
 * Manter o YAML dentro do repositório evita expor tokens no bundle do
 * navegador e permite publicar o site como conteúdo estático (GitHub Pages).
 */
export const profile = load(profileYaml, { schema: JSON_SCHEMA }) as Profile;

export function loadProfile(): Profile {
  return profile;
}
