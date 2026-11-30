import type { ProjectSlug } from "@/lib/i18n";

export type ProjectMeta = {
  slug: ProjectSlug;
  featured: boolean;
  year?: string;
  stack: string[];
  links?: { github?: string };
};

export const projects: ProjectMeta[] = [
  {
    slug: "pos-modernization",
    featured: true,
    year: "2023 – now",
    stack: ["Next.js", "TypeScript", "Refine", "REST API"],
  },
  {
    slug: "payroll-system",
    featured: true,
    year: "2023 – now",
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
    year: "2022 – 2023",
    stack: ["React.js"],
  },
  {
    slug: "spotidev",
    featured: false,
    year: "2021",
    stack: ["React.js", "Redux", "Spotify API"],
    links: { github: "https://github.com/abazer27/final-project-gg" },
  },
  {
    slug: "desa-digital",
    featured: false,
    year: "2021",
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
