import Link from "next/link";
import { notFound } from "next/navigation";
import { Tags } from "@/components/sections";
import { getProject, projects } from "@/data/projects";
import { getDictionary } from "@/lib/dictionaries";
import { formatYears } from "@/lib/format";
import { hasLocale, locales } from "@/lib/i18n";

export function generateStaticParams() {
  return locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!hasLocale(lang) || !project) notFound();
  const item = (await getDictionary(lang)).projectItems[project.slug];

  return {
    title: item.title,
    description: item.summary,
    alternates: {
      canonical: `/${lang}/projects/${slug}`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}/projects/${slug}`])),
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!hasLocale(lang) || !project) notFound();
  const dict = await getDictionary(lang);
  const item = dict.projectItems[project.slug];
  const label = dict.projects;

  return (
    <article className="mx-auto max-w-3xl px-5 py-14">
      <Link href={`/${lang}#projects`} className="font-mono text-sm text-muted hover:text-accent">
        ← {label.back}
      </Link>
      <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">{item.title}</h1>
      {project.years && (
        <p className="mt-2 font-mono text-sm text-muted">
          {formatYears(project.years.start, project.years.end, dict.experience.present)}
        </p>
      )}
      <p className="mt-6 text-lg text-muted">{item.description}</p>

      {item.highlights.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-3 font-mono text-sm text-accent">{label.highlights}</h2>
          <ul className="list-disc space-y-2 pl-5 text-muted marker:text-accent">
            {item.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-10">
        <h2 className="mb-3 font-mono text-sm text-accent">{label.stack}</h2>
        <Tags items={project.stack} />
      </section>

      {project.links?.github && (
        <a
          href={project.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-block rounded border border-line px-4 py-2 text-sm hover:border-accent hover:text-accent"
        >
          {label.source} ↗
        </a>
      )}
    </article>
  );
}
