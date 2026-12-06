/** Returns an error message, or null on success. */
export async function postJson(url: string, body: unknown): Promise<string | null> {
  try {
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), keepalive: true });
    if (res.ok) return null;
    const data: { error?: string } = await res.json().catch(() => ({}));
    return data.error ?? "Something went wrong. Please try again.";
  } catch {
    return "You seem to be offline. Please try again.";
  }
}
