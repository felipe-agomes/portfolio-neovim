import { useCallback, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "portfolio-neovim:breakpoints";

type BreakpointMap = Record<string, number[]>;

interface UseBreakpointsResult {
  active: ReadonlySet<number>;
  toggle: (line: number) => void;
  clear: () => void;
}

function readStored(): BreakpointMap {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return {};
    }

    const parsed: unknown = JSON.parse(raw);

    if (parsed === null || typeof parsed !== "object") {
      return {};
    }

    return Object.fromEntries(
      Object.entries(parsed).filter((entry): entry is [string, number[]] =>
        Array.isArray(entry[1]),
      ),
    );
  } catch {
    return {};
  }
}

/** Breakpoints visuais por arquivo, persistidos na sessão do navegador. */
export function useBreakpoints(pathname: string): UseBreakpointsResult {
  const [breakpoints, setBreakpoints] = useState<BreakpointMap>(readStored);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(breakpoints));
    } catch {
      // armazenamento indisponível (modo privado ou cota cheia)
    }
  }, [breakpoints]);

  const toggle = useCallback(
    (line: number): void => {
      setBreakpoints((current) => {
        const lines = current[pathname] ?? [];
        const nextLines = lines.includes(line)
          ? lines.filter((item) => item !== line)
          : [...lines, line];

        return { ...current, [pathname]: nextLines };
      });
    },
    [pathname],
  );

  const active = useMemo(() => new Set(breakpoints[pathname] ?? []), [breakpoints, pathname]);

  const clear = useCallback((): void => {
    setBreakpoints((current) => ({ ...current, [pathname]: [] }));
  }, [pathname]);

  return { active, toggle, clear };
}
