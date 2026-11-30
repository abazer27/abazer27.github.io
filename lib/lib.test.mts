import assert from "node:assert/strict";
import { test } from "node:test";
import { isRateLimited, parseContact } from "./contact.ts";
import { formatPeriod, formatYears } from "./format.ts";
import { complete } from "./terminal.ts";

const args = { open: ["pos-modernization", "payroll-system", "spotidev"], lang: ["en", "id"], theme: ["dark", "light"] };

test("complete: command prefixes", () => {
  assert.equal(complete("sk", args), "skills ");
  assert.equal(complete("e", args), "experience ");
  assert.equal(complete("c", args), "c"); // contact, clear: shared prefix is just "c"
  assert.equal(complete("zzz", args), "zzz");
});

test("complete: arguments", () => {
  assert.equal(complete("open sp", args), "open spotidev");
  assert.equal(complete("open p", args), "open p"); // pos-modernization vs payroll-system
  assert.equal(complete("open po", args), "open pos-modernization");
  assert.equal(complete("lang i", args), "lang id");
  assert.equal(complete("help x", args), "help x");
});

test("formatYears", () => {
  assert.equal(formatYears("2021", undefined, "now"), "2021");
  assert.equal(formatYears("2022", "2023", "now"), "2022 – 2023");
  assert.equal(formatYears("2023", null, "Sekarang"), "2023 – Sekarang");
});

test("formatPeriod uses the locale and present label", () => {
  assert.equal(formatPeriod("2023-10", null, "en", "Present"), "Oct 2023 – Present");
  assert.match(formatPeriod("2021-12", "2022-12", "id", "Sekarang"), /Des 2021 – Des 2022/);
});

const form = (fields: Record<string, string>) => {
  const f = new FormData();
  for (const [k, v] of Object.entries(fields)) f.set(k, v);
  return f;
};

test("parseContact validates and trims", () => {
  const ok = parseContact(form({ name: " A ", email: "a@b.co", message: " hi " }));
  assert.deepEqual(ok, { values: { name: "A", email: "a@b.co", message: "hi" }, valid: true });
  assert.equal(parseContact(form({ name: "A", email: "nope", message: "hi" })).valid, false);
  assert.equal(parseContact(form({ name: "", email: "a@b.co", message: "hi" })).valid, false);
  assert.equal(parseContact(form({ name: "A", email: "a@b.co", message: "x".repeat(5001) })).valid, false);
});

test("isRateLimited allows 3 per window then recovers", () => {
  const t = 1_000_000;
  assert.equal(isRateLimited("ip1", t), false);
  assert.equal(isRateLimited("ip1", t + 1), false);
  assert.equal(isRateLimited("ip1", t + 2), false);
  assert.equal(isRateLimited("ip1", t + 3), true);
  assert.equal(isRateLimited("ip2", t + 3), false); // other IPs unaffected
  assert.equal(isRateLimited("ip1", t + 10 * 60_000 + 3), false); // window passed
});
