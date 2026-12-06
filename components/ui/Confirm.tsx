/** Shows a value. Sentences that are still unconfirmed are left out; if nothing is left, guests are invited to ask. */
export function Fact({ children }: { children: string | number | null | undefined }) {
  const text = String(children ?? "");
  const known = (text.match(/[^.!?]+[.!?]*/g) ?? []).filter((s) => !s.includes("[CONFIRM]")).join("").trim();
  return <>{known || "Ask us"}</>;
}
