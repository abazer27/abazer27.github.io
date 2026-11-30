import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { formatPeriod } from "@/lib/format";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { skills } from "@/data/skills";
import { Terminal } from "./terminal";

export function Hero({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const lines = {
    about: [dict.about.summary, dict.about.summary2],
    skills: Object.entries(skills).map(
      ([group, items]) =>
        `${dict.skills.groups[group as keyof typeof dict.skills.groups]}: ${items.join(", ")}`,
    ),
    experience: experience.map((e) => {
      const item = dict.experienceItems[e.id];
      return `${formatPeriod(e.start, e.end, lang, dict.experience.present)}  ${item.role} @ ${e.company}`;
    }),
    contact: [
      `email     ${site.email}`,
      `github    ${site.socials.github}`,
      `linkedin  ${site.socials.linkedin}`,
    ],
  };

  return (
    <section className="relative">
      <div className="bg-grid absolute inset-x-0 top-0 -z-10 h-[32rem]" aria-hidden="true" />
      <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="font-mono text-sm text-accent">{dict.hero.greeting}</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">{site.name}</h1>
          <p className="mt-3 text-xl text-muted">{dict.hero.role}</p>
          <p className="mt-4 max-w-md text-muted">{dict.hero.tagline}</p>
          <p className="mt-2 font-mono text-xs text-muted">{site.location}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded bg-accent px-4 py-2 text-sm font-medium text-accent-fg hover:opacity-90"
            >
              {dict.hero.viewProjects}
            </a>
            <a
              href="#contact"
              className="rounded border border-line px-4 py-2 text-sm hover:border-accent hover:text-accent"
            >
              {dict.hero.contactMe}
            </a>
          </div>
        </div>
        <Terminal
          lang={lang}
          labels={dict.terminal}
          cv={site.cv}
          about={lines.about}
          skills={lines.skills}
          experience={lines.experience}
          contact={lines.contact}
          projects={projects.map((p) => ({ slug: p.slug, title: dict.projectItems[p.slug].title }))}
        />
      </div>
    </section>
  );
}
