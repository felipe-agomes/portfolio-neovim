import { describe, expect, it } from "vitest";
import { portfolioView, profile } from "../../lib/profile";

describe("profile resolvido", () => {
  it("usa a view portfolio-python por padrão", () => {
    expect(portfolioView).toBe("portfolio-python");
    expect(profile.highlightSkills).toContain("Python");
  });

  it("carrega os dados da pessoa", () => {
    expect(profile.person.name).toMatch(/Felipe/i);
    expect(profile.person.location.city).toBeTruthy();
    expect(profile.person.links.length).toBeGreaterThan(0);
  });

  it("seleciona os projetos e skills da view Python", () => {
    expect(profile.experience.length).toBeGreaterThan(0);
    expect(profile.experience.every((item) => item.achievements.length > 0)).toBe(true);
    expect(profile.projects.map((item) => item.id)).toEqual([
      "fastapi-tasks-api",
      "bpmn-yaml-editor-python",
      "flow-test-cli-python",
      "jobgrep",
    ]);
    expect(profile.skills.map((item) => item.id)).toEqual([
      "python",
      "databases",
      "tools",
      "practices",
    ]);
  });

  it("aplica overrides internos da empresa só no site", () => {
    const admrh = profile.experience.find((item) => item.id === "admrh");
    const escala = admrh?.achievements.find((item) => item.id === "admrh-escala");

    expect(admrh?.scale.employees).toBeNull();
    expect(admrh?.scale.largest_client).toBeNull();
    expect(escala?.text).not.toContain("TJSC");
    expect(escala?.text).not.toContain("40 mil");
  });

  it("mantém headline/summary da view Python", () => {
    expect(profile.career.headline).toContain("Python");
    expect(profile.career.summary).toBeTruthy();
  });
});
