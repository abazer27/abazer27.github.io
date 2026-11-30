import Link from "next/link";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { formatPeriod, formatYears } from "@/lib/format";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { skills } from "@/data/skills";
import { Reveal } from "./reveal";

type Props = { lang: Locale; dict: Dictionary };

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-5xl px-5 py-14">
      <Reveal>
        <h2 className="mb-8 font-mono text-2xl font-semibold">
          <span className="text-accent">#</span> {title}
        </h2>
      </Reveal>
      {children}
    </section>
  );
}

export function Tags({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((s) => (
        <li key={s} className="rounded border border-line px-2 py-0.5 font-mono text-xs text-muted">
          {s}
        </li>
      ))}
    </ul>
  );
}

export function About({ dict }: Props) {
  const a = dict.about;
  return (
    <Section id="about" title={a.title}>
      <Reveal className="grid gap-10 md:grid-cols-[3fr_2fr]">
        <div className="space-y-4 text-muted">
          <p>{a.summary}</p>
          <p>{a.summary2}</p>
        </div>
        <div className="space-y-6">
          <div>
            <h3 className="mb-2 font-mono text-sm text-accent">{a.educationTitle}</h3>
            <ul className="space-y-3 text-sm">
              {a.education.map((e) => (
                <li key={e.school}>
                  <p className="font-medium">{e.school}</p>
                  <p className="text-muted">{e.detail}</p>
                  <p className="font-mono text-xs text-muted">
                    {e.period} · {e.location}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-2 font-mono text-sm text-accent">{a.languagesTitle}</h3>
            <ul className="space-y-1 text-sm">
              {a.languages.map((l) => (
                <li key={l.name}>
                  {l.name} <span className="text-muted">— {l.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

export function Skills({ dict }: Props) {
  return (
    <Section id="skills" title={dict.skills.title}>
      <Reveal className="grid gap-6 md:grid-cols-3">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group} className="rounded-lg border border-line bg-surface p-5">
            <h3 className="mb-3 font-mono text-sm text-accent">
              {dict.skills.groups[group as keyof typeof dict.skills.groups]}
            </h3>
            <Tags items={items} />
          </div>
        ))}
      </Reveal>
    </Section>
  );
}

export function Projects({ lang, dict }: Props) {
  const featured = projects.filter((p) => p.featured);
  const other = projects.filter((p) => !p.featured);
  const card = (p: (typeof projects)[number], i: number) => {
    const item = dict.projectItems[p.slug];
    return (
      <Reveal key={p.slug} delay={i * 0.05}>
        <Link
          href={`/${lang}/projects/${p.slug}`}
          className="group flex h-full flex-col gap-3 rounded-lg border border-line bg-surface p-5 transition-colors hover:border-accent"
        >
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-semibold group-hover:text-accent">{item.title}</h3>
            {p.years && (
              <span className="font-mono text-xs text-muted">
                {formatYears(p.years.start, p.years.end, dict.experience.present)}
              </span>
            )}
          </div>
          <p className="flex-1 text-sm text-muted">{item.summary}</p>
          <Tags items={p.stack} />
        </Link>
      </Reveal>
    );
  };

  return (
    <Section id="projects" title={dict.projects.title}>
      <p className="-mt-4 mb-8 text-muted">{dict.projects.intro}</p>
      <div className="grid gap-4 md:grid-cols-2">{featured.map(card)}</div>
      <h3 className="mb-4 mt-10 font-mono text-sm text-accent">{dict.projects.other}</h3>
      <div className="grid gap-4 md:grid-cols-3">{other.map(card)}</div>
    </Section>
  );
}

export function Experience({ lang, dict }: Props) {
  return (
    <Section id="experience" title={dict.experience.title}>
      <ol className="space-y-8 border-l border-line pl-6">
        {experience.map((e) => {
          const item = dict.experienceItems[e.id];
          return (
            <li key={e.id} className="relative">
              <span className="absolute -left-[1.9rem] top-1.5 size-2.5 rounded-full bg-accent" aria-hidden="true" />
              <Reveal>
                <p className="font-mono text-xs text-muted">
                  {formatPeriod(e.start, e.end, lang, dict.experience.present)}
                </p>
                <h3 className="mt-1 font-semibold">
                  {item.role} <span className="font-normal text-muted">· {e.company}</span>
                </h3>
                <p className="text-sm text-muted">{e.location}</p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted marker:text-accent">
                  {item.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="mt-3">
                  <Tags items={e.stack} />
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

export function Resume({ dict }: Props) {
  return (
    <Section id="resume" title={dict.resume.title}>
      <Reveal className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-line bg-surface p-6">
        <p className="text-muted">{dict.resume.text}</p>
        <a
          href={site.cv}
          download
          className="rounded bg-accent px-4 py-2 text-sm font-medium text-accent-fg hover:opacity-90"
        >
          {dict.resume.download}
        </a>
      </Reveal>
    </Section>
  );
}
