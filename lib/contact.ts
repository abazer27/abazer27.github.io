const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ContactInput = { name: string; email: string; message: string };

export function parseContact(formData: FormData): { values: ContactInput; valid: boolean } {
  const values = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
  };
  const { name, email, message } = values;
  const valid = Boolean(
    name && name.length <= 100 && EMAIL_RE.test(email) && email.length <= 200 && message && message.length <= 5000,
  );
  return { values, valid };
}

// shortcut: in-memory, per server instance, resets on restart; use a shared store (e.g. Redis) when scaling out.
const hits = new Map<string, number[]>();

export function isRateLimited(key: string, now = Date.now(), max = 3, windowMs = 10 * 60_000) {
  for (const [k, times] of hits) {
    if (times.every((t) => now - t >= windowMs)) hits.delete(k);
  }
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= max) return true;
  hits.set(key, [...recent, now]);
  return false;
}
