import { describe, expect, it } from "vitest";
import { cvView, profile } from "../../lib/profile";

describe("profile resolvido", () => {
  it("usa a view java por padrão", () => {
    expect(cvView).toBe("java");
    expect(profile.highlightSkills).toContain("Java");
  });

  it("carrega os dados da pessoa", () => {
    expect(profile.person.name).toMatch(/Felipe/i);
    expect(profile.person.location.city).toBeTruthy();
    expect(profile.person.links.length).toBeGreaterThan(0);
  });

  it("filtra experiência, projetos e skills pela view", () => {
    expect(profile.experience.length).toBeGreaterThan(0);
    expect(profile.experience.every((item) => item.achievements.length > 0)).toBe(true);
    expect(profile.projects.map((item) => item.id)).toContain("bpmn-yaml-editor");
    expect(profile.projects.map((item) => item.id)).not.toContain("fastapi-tasks-api");
    expect(profile.skills.map((item) => item.id)).toEqual([
      "languages",
      "frameworks",
      "databases",
      "tools",
      "platforms",
      "practices",
    ]);
  });

  it("aplica headline/summary da view", () => {
    expect(profile.career.headline).toContain("Java");
    expect(profile.career.summary).toBeTruthy();
  });
});
