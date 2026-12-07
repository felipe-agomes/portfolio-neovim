import { paginate } from "../../lib/paginate";

describe("paginate", () => {
  const items = [1, 2, 3, 4, 5];

  it("retorna a fatia da página", () => {
    expect(paginate(items, 2, 2)).toEqual({ items: [3, 4], page: 2, totalPages: 3 });
  });

  it("clampa página menor que 1", () => {
    expect(paginate(items, 0, 2).page).toBe(1);
  });

  it("clampa página acima do total", () => {
    expect(paginate(items, 9, 2).page).toBe(3);
  });

  it("mantém ao menos uma página quando vazio", () => {
    expect(paginate([], 1, 6)).toEqual({ items: [], page: 1, totalPages: 1 });
  });
});
