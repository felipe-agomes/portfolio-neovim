import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { useBreakpoints } from "../../lib/useBreakpoints";

describe("useBreakpoints", () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  it("alterna o breakpoint da linha", () => {
    const { result } = renderHook(() => useBreakpoints("/skills"));

    act(() => result.current.toggle(3));
    expect(result.current.active.has(3)).toBe(true);

    act(() => result.current.toggle(3));
    expect(result.current.active.has(3)).toBe(false);
  });

  it("mantém os breakpoints separados por rota", () => {
    const { result, rerender } = renderHook(({ path }) => useBreakpoints(path), {
      initialProps: { path: "/skills" },
    });

    act(() => result.current.toggle(2));

    rerender({ path: "/experience" });
    expect(result.current.active.has(2)).toBe(false);

    rerender({ path: "/skills" });
    expect(result.current.active.has(2)).toBe(true);
  });

  it("restaura os breakpoints do sessionStorage", () => {
    const first = renderHook(() => useBreakpoints("/skills"));

    act(() => first.result.current.toggle(7));
    first.unmount();

    const second = renderHook(() => useBreakpoints("/skills"));

    expect(second.result.current.active.has(7)).toBe(true);
  });

  it("limpa apenas os breakpoints do arquivo atual", () => {
    const { result, rerender } = renderHook(({ path }) => useBreakpoints(path), {
      initialProps: { path: "/skills" },
    });

    act(() => result.current.toggle(2));
    rerender({ path: "/experience" });
    act(() => result.current.toggle(4));

    rerender({ path: "/skills" });
    act(() => result.current.clear());
    expect(result.current.active.size).toBe(0);

    rerender({ path: "/experience" });
    expect(result.current.active.has(4)).toBe(true);
  });
});
