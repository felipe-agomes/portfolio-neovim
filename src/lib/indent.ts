const INDENT_CLASSES: Record<number, string> = {
  0: "pl-2",
  1: "pl-6",
  2: "pl-10",
  3: "pl-14",
};

export function indentClass(indent: number): string {
  return INDENT_CLASSES[indent] ?? INDENT_CLASSES[0] ?? "pl-2";
}
