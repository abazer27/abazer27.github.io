"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { hasLocale, locales, type ProjectSlug } from "@/lib/i18n";
import { complete } from "@/lib/terminal";

type Labels = {
  title: string;
  welcome: string;
  quick: string;
  inputLabel: string;
  unknown: string;
  usageOpen: string;
  projectNotFound: string;
  opening: string;
  downloading: string;
  langCurrent: string;
  langSwitching: string;
  themeSet: string;
  themeUsage: string;
  help: Record<string, string>;
};

type Props = {
  lang: string;
  labels: Labels;
  about: string[];
  skills: string[];
  projects: { slug: ProjectSlug; title: string }[];
  experience: string[];
  contact: string[];
  cv: string;
};

type Entry = { cmd?: string; lines: string[] };

const QUICK = ["help", "about", "skills", "projects", "experience", "contact", "resume"];
const fill = (s: string, vars: Record<string, string>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => vars[k]);

export function Terminal({ lang, labels, about, skills, projects, experience, contact, cv }: Props) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [entries, setEntries] = useState<Entry[]>([{ lines: [labels.welcome] }]);
  const [value, setValue] = useState("");
  const past = useRef<string[]>([]);
  const cursor = useRef(0);
  const scroller = useRef<HTMLDivElement>(null);
  const inputEl = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries]);

  function execute(raw: string): string[] | null {
    const [name, ...args] = raw.toLowerCase().split(/\s+/);
    switch (name) {
      case "help":
        return Object.entries(labels.help).map(([c, d]) => `${c.padEnd(12)}${d}`);
      case "about":
        return about;
      case "skills":
        return skills;
      case "projects":
        return projects.map((p) => `${p.slug.padEnd(20)}${p.title}`);
      case "experience":
        return experience;
      case "contact":
        return contact;
      case "resume": {
        const a = document.createElement("a");
        a.href = cv;
        a.download = "";
        a.click();
        return [labels.downloading];
      }
      case "lang": {
        const next = args[0];
        if (!next || !hasLocale(next)) return [fill(labels.langCurrent, { lang })];
        router.push(`/${next}`);
        return [fill(labels.langSwitching, { lang: next })];
      }
      case "theme": {
        const next = args[0] ?? (resolvedTheme === "dark" ? "light" : "dark");
        if (next !== "dark" && next !== "light") return [labels.themeUsage];
        setTheme(next);
        return [fill(labels.themeSet, { theme: next })];
      }
      case "open": {
        if (!args[0]) return [labels.usageOpen];
        const project = projects.find((p) => p.slug === args[0]);
        if (!project) return [fill(labels.projectNotFound, { slug: args[0] })];
        router.push(`/${lang}/projects/${project.slug}`);
        return [fill(labels.opening, { title: project.title })];
      }
      case "clear":
        return null;
      default:
        return [fill(labels.unknown, { cmd: name })];
    }
  }

  function run(raw: string) {
    const input = raw.trim();
    if (!input) return;
    past.current.push(input);
    cursor.current = past.current.length;
    const lines = execute(input);
    setEntries((prev) => (lines ? [...prev, { cmd: input, lines }] : []));
    setValue("");
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") return run(value);
    if (e.key === "Tab") {
      e.preventDefault();
      return setValue(
        complete(value, { open: projects.map((p) => p.slug), lang: locales, theme: ["dark", "light"] }),
      );
    }
    if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
    e.preventDefault();
    const next = Math.min(Math.max(cursor.current + (e.key === "ArrowUp" ? -1 : 1), 0), past.current.length);
    cursor.current = next;
    setValue(past.current[next] ?? "");
  }

  return (
    <div className="overflow-hidden rounded-lg border border-line bg-surface font-mono text-sm shadow-lg">
      <div className="flex items-center gap-2 border-b border-line px-4 py-2 text-xs text-muted">
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
        <span className="ml-2">{labels.title}</span>
      </div>
      <div ref={scroller} role="log" aria-live="polite" className="h-72 overflow-y-auto px-4 py-3">
        {entries.map((entry, i) => (
          <div key={i} className="mb-2">
            {entry.cmd && (
              <div>
                <span className="text-accent">$</span> {entry.cmd}
              </div>
            )}
            {entry.lines.map((line, j) => (
              <div key={j} className="whitespace-pre-wrap break-words text-muted">
                {line}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 border-t border-line px-4 py-2" onClick={() => inputEl.current?.focus()}>
        <span className="text-accent" aria-hidden="true">$</span>
        <input
          ref={inputEl}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
          aria-label={labels.inputLabel}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          className="min-w-0 flex-1 bg-transparent text-fg outline-none placeholder:text-muted"
        />
      </div>
      <div className="flex flex-wrap gap-2 border-t border-line px-4 py-3" role="group" aria-label={labels.quick}>
        {QUICK.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => run(c)}
            className="rounded border border-line px-2 py-1 text-xs text-muted hover:border-accent hover:text-accent"
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
