import { parse } from "yaml";
import { getFileContent } from "./githubClient";
import type { Profile } from "./types";

export async function loadProfile(): Promise<Profile> {
  const content = await getFileContent("curriculo", "src/data/profile.yml");

  return parse(content!) as Profile;
}
