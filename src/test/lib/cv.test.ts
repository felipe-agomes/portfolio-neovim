import { describe, expect, it } from "vitest";
import { applyOverrides, mergeViews, resolveCv } from "../../lib/cv";
import type { CvOverrides, CvView } from "../../types/cv";
import type { Profile } from "../../types/profile";

function createProfile(): Profile {
  return {
    person: {
      name: "Felipe",
      email: "felipe@example.com",
      phone: "+55 48 99999-9999",
      location: { city: "Florianópolis", state: "SC", country: "BR" },
      links: [],
    },
    career: {
      since: "2023-10",
      headline: "Desenvolvedor Java",
      summary: "Resumo Java",
      long_bio: "Bio Java",
      objectives: "Objetivo Java",
      availability: { work_models: ["remote"], start: "immediate" },
    },
    experience: [
      {
        id: "admrh",
        company: "ADMRH",
        company_description: "Empresa",
        role: "Desenvolvedor",
        start: "2023-10",
        end: null,
        location: "Florianópolis",
        work_model: "hybrid",
        scale: {
          employees: 100,
          clients: 80,
          team_size: null,
          largest_client: { name: "TJSC", active_employees: 40000 },
        },
        stack: ["Java", "Oracle"],
        achievements: [{ id: "a1", text: "Feito", tags: [] }],
      },
    ],
    projects: [
      {
        id: "p1",
        name: "Projeto",
        context: "Pessoal",
        kind: "work",
        summary: "Resumo",
        stack: [],
        links: [],
        examples: [],
      },
    ],
    skills: [{ id: "s1", label: "Habilidades", items: ["Python"] }],
    education: [],
    certifications: [],
    spoken_languages: [],
  } as unknown as Profile;
}

function createView(): CvView {
  return {
    lang: "pt",
    page_limit: 2,
    highlight_skills: [],
    sections: ["experience"],
    experience: [{ id: "admrh" }],
    projects: [],
    skills: [],
    education: [],
    certifications: [],
    spoken_languages: [],
  };
}

describe("applyOverrides", () => {
  it("retorna o mesmo profile sem overrides", () => {
    const profile = createProfile();

    expect(applyOverrides(profile)).toBe(profile);
  });

  it("substitui escalares", () => {
    const profile = applyOverrides(createProfile(), {
      career: { headline: "Desenvolvedor Python" },
    });

    expect(profile.career.headline).toBe("Desenvolvedor Python");
  });

  it("remove campos com null", () => {
    const profile = applyOverrides(createProfile(), {
      experience: { admrh: { scale: { employees: null, largest_client: null } } },
    });

    expect(profile.experience[0]?.scale.employees).toBeNull();
    expect(profile.experience[0]?.scale.largest_client).toBeNull();
    expect(profile.experience[0]?.scale.clients).toBe(80);
  });

  it("substitui listas inteiras", () => {
    const profile = applyOverrides(createProfile(), {
      experience: { admrh: { stack: ["Python"] } },
    });

    expect(profile.experience[0]?.stack).toEqual(["Python"]);
  });

  it("rejeita id inexistente", () => {
    expect(() => applyOverrides(createProfile(), { experience: { nada: {} } })).toThrow("nada");
  });

  it("rejeita seção inexistente", () => {
    const overrides = { nada: {} } as unknown as CvOverrides;

    expect(() => applyOverrides(createProfile(), overrides)).toThrow("não pode ser sobrescrita");
  });

  it("ignora seções vazias", () => {
    const overrides = { career: undefined } as CvOverrides;

    expect(applyOverrides(createProfile(), overrides)).toBeDefined();
  });

  it("rejeita seção de lista inválida", () => {
    const profile = { ...createProfile(), experience: null } as unknown as Profile;

    expect(() => applyOverrides(profile, { experience: {} })).toThrow("inválida");
  });

  it("patcheia itens aninhados por id", () => {
    const profile = applyOverrides(createProfile(), {
      experience: { admrh: { achievements: { a1: { text: "Outro" } } } },
    });

    expect(profile.experience[0]?.achievements[0]?.text).toBe("Outro");
  });

  it("remove itens aninhados com null", () => {
    const profile = applyOverrides(createProfile(), {
      experience: { admrh: { achievements: { a1: null } } },
    });

    expect(profile.experience[0]?.achievements).toEqual([]);
  });

  it("rejeita id aninhado inexistente com o caminho", () => {
    expect(() =>
      applyOverrides(createProfile(), {
        experience: { admrh: { achievements: { nada: {} } } },
      }),
    ).toThrow("experience.admrh.achievements");
  });
});

describe("mergeViews", () => {
  it("sobrepõe apenas os campos declarados na view filha", () => {
    const base = createView();
    const child = {
      extends: "cv-java",
      headline: "Desenvolvedor Python",
      experience: [{ id: "admrh", bullets: ["a1"] }],
    } as unknown as CvView;

    const merged = mergeViews(base, child);

    expect(merged.extends).toBeUndefined();
    expect(merged.headline).toBe("Desenvolvedor Python");
    expect(merged.experience).toEqual([{ id: "admrh", bullets: ["a1"] }]);
    expect(merged.projects).toEqual(base.projects);
  });
});

describe("resolveCv", () => {
  it("aplica overrides antes da seleção", () => {
    const view: CvView = {
      ...createView(),
      long_bio: "Bio Python",
      overrides: { experience: { admrh: { scale: { employees: null } } } },
    };

    const resolved = resolveCv(createProfile(), view);

    expect(resolved.career.long_bio).toBe("Bio Python");
    expect(resolved.experience[0]?.scale.employees).toBeNull();
  });

  it("mantém campos da base quando a view não sobrescreve", () => {
    const resolved = resolveCv(createProfile(), createView());

    expect(resolved.career.long_bio).toBe("Bio Java");
    expect(resolved.highlightSkills).toEqual([]);
  });

  it("seleciona itens e ignora referências inexistentes", () => {
    const view: CvView = {
      ...createView(),
      experience: [{ id: "admrh", bullets: ["a1"] }],
      projects: ["p1", "nao-existe"],
      skills: ["s1"],
    };

    const resolved = resolveCv(createProfile(), view);

    expect(resolved.experience[0]?.achievements.map((item) => item.id)).toEqual(["a1"]);
    expect(resolved.projects.map((item) => item.id)).toEqual(["p1"]);
    expect(resolved.skills.map((item) => item.id)).toEqual(["s1"]);
  });

  it("ignora experiência inexistente", () => {
    const view: CvView = { ...createView(), experience: [{ id: "nao-existe" }] };

    expect(resolveCv(createProfile(), view).experience).toEqual([]);
  });
});
