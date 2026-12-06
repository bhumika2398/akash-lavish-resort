export interface Toast { text: string; ok: boolean }
export const toast = (text: string, ok = true) => window.dispatchEvent(new CustomEvent<Toast>("toast", { detail: { text, ok } }));
