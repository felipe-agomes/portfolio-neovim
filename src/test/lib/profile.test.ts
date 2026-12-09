import { describe, expect, it } from "vitest";
import { cvView, profile } from "../../lib/profile";

describe("profile resolvido", () => {
  it("usa a view portfolio por padrão", () => {
    expect(cvView).toBe("portfolio");
    expect(profile.highlightSkills).toContain("Java");
  });

  it("carrega os dados da pessoa", () => {
    expect(profile.person.name).toMatch(/Felipe/i);
    expect(profile.person.location.city).toBeTruthy();
    expect(profile.person.links.length).toBeGreaterThan(0);
  });

  it("seleciona todos os projetos e skills da view portfolio", () => {
    expect(profile.experience.length).toBeGreaterThan(0);
    expect(profile.experience.every((item) => item.achievements.length > 0)).toBe(true);
    expect(profile.projects.map((item) => item.id)).toEqual([
      "fastapi-tasks-api",
      "bpmn-yaml-editor-python",
      "payroll-performance-monitor",
      "payroll-comparator",
      "flow-test-cli-python",
      "protocol-integration",
      "job-scraper",
    ]);
    expect(profile.skills.map((item) => item.id)).toEqual([
      "python",
      "languages",
      "frameworks",
      "databases",
      "tools",
      "platforms",
      "practices",
    ]);
  });

  it("mantém headline/summary da base", () => {
    expect(profile.career.headline).toContain("Java");
    expect(profile.career.summary).toBeTruthy();
  });
});
