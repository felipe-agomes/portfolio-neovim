import { JSON_SCHEMA, load } from "js-yaml";
import profileYaml from "../data/profile.yml?raw";
import type { Profile } from "./types";

export const profile = load(profileYaml, { schema: JSON_SCHEMA }) as Profile;
