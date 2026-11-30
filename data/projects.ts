import type { ProjectSlug } from "@/lib/i18n";

export type ProjectMeta = {
  slug: ProjectSlug;
  featured: boolean;
  years?: { start: string; end?: string | null }; // end: undefined = single year, null = ongoing
  stack: string[];
  links?: { github?: string };
};

export const projects: ProjectMeta[] = [
  {
    slug: "pos-modernization",
    featured: true,
    years: { start: "2023", end: null },
    stack: ["Next.js", "TypeScript", "Refine", "REST API"],
  },
  {
    slug: "payroll-system",
    featured: true,
    years: { start: "2023", end: null },
    stack: ["Next.js", "TypeScript", "React Hook Form", "ASP.NET", "SQL Server"],
  },
  {
    slug: "garis-2-architect",
    featured: true,
    stack: ["Next.js", "Tailwind CSS"],
  },
  {
    slug: "smartdb-jakarta",
    featured: true,
    years: { start: "2022", end: "2023" },
    stack: ["React.js"],
  },
  {
    slug: "spotidev",
    featured: false,
    years: { start: "2021" },
    stack: ["React.js", "Redux", "Spotify API"],
    links: { github: "https://github.com/abazer27/final-project-gg" },
  },
  {
    slug: "desa-digital",
    featured: false,
    years: { start: "2021" },
    stack: ["Vue.js", "Nuxt", "Windi CSS", "Swiper.js"],
  },
  {
    slug: "poketop",
    featured: false,
    stack: ["React.js", "GraphQL", "Emotion"],
    links: { github: "https://github.com/abazer27/PokeTop" },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
