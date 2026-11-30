export const COMMANDS = [
  "help",
  "about",
  "skills",
  "projects",
  "experience",
  "contact",
  "resume",
  "lang",
  "theme",
  "open",
  "clear",
] as const;

const commonPrefix = (a: string, b: string) => {
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  return a.slice(0, i);
};

/** Tab-completes a command, or the argument of commands listed in `args`. */
export function complete(input: string, args: Record<string, readonly string[]>): string {
  const parts = input.split(/\s+/);
  if (parts.length > 2) return input;

  const isCommand = parts.length === 1;
  const prefix = (isCommand ? parts[0] : parts[1]).toLowerCase();
  const pool = isCommand ? COMMANDS : (args[parts[0].toLowerCase()] ?? []);
  const hits = pool.filter((c) => c.startsWith(prefix));
  if (!hits.length) return input;

  const done = hits.reduce(commonPrefix) + (hits.length === 1 && isCommand ? " " : "");
  return isCommand ? done : `${parts[0]} ${done}`;
}
