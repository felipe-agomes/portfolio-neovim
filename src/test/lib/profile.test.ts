import { describe, expect, it } from "vitest";
import { profile } from "../../lib/profile";

describe("profile", () => {
  it("carrega os dados da pessoa", () => {
    expect(profile.person.name).toMatch(/Felipe/i);
    expect(profile.person.location.city).toBeTruthy();
    expect(profile.person.links.length).toBeGreaterThan(0);
  });

  it("carrega a carreira", () => {
    expect(profile.career.headline).toBeTruthy();
    expect(profile.career.summary).toBeTruthy();
  });

  it("mantém experiência, projetos e skills", () => {
    expect(profile.experience.length).toBeGreaterThan(0);
    expect(profile.projects.length).toBeGreaterThan(0);
    expect(profile.skills.length).toBeGreaterThan(0);
  });

  it("mantém ids únicos em cada coleção", () => {
    const ids = [
      ...profile.experience.map((item) => item.id),
      ...profile.projects.map((item) => item.id),
      ...profile.skills.map((item) => item.id),
      ...profile.education.map((item) => item.id),
    ];

    expect(new Set(ids).size).toBe(ids.length);
  });
});
