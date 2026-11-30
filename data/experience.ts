import type { ExperienceId } from "@/lib/i18n";

export type ExperienceMeta = {
  id: ExperienceId;
  company: string;
  location: string;
  start: string; // yyyy-mm
  end: string | null; // null = present
  stack: string[];
};

export const experience: ExperienceMeta[] = [
  {
    id: "payfirst",
    company: "PT Global Edge Teknologi (Payfirst)",
    location: "Jakarta",
    start: "2023-10",
    end: null,
    stack: ["Next.js", "TypeScript", "Refine", "ASP.NET", "C#", "SQL Server"],
  },
  {
    id: "smartdb",
    company: "SmartDB Jakarta",
    location: "Jakarta",
    start: "2022-10",
    end: "2023-01",
    stack: ["React.js"],
  },
  {
    id: "ocbc",
    company: "PT OCBC NISP Tbk",
    location: "Jakarta",
    start: "2022-06",
    end: "2023-10",
    stack: ["C#", "ASP.NET", "SQL Server", "SFTP"],
  },
  {
    id: "jds",
    company: "Jabar Digital Service",
    location: "Bandung",
    start: "2021-09",
    end: "2021-12",
    stack: ["Nuxt", "Vue.js", "Windi CSS", "PostCSS"],
  },
  {
    id: "gigih",
    company: "Generasi Gigih",
    location: "Jakarta",
    start: "2021-05",
    end: "2021-12",
    stack: ["React.js", "Redux", "Spotify API"],
  },
];
