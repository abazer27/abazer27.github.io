import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { getProject } from "@/data/projects";
import { site } from "@/data/site";
import { getDictionary } from "@/lib/dictionaries";
import { hasLocale } from "@/lib/i18n";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!hasLocale(lang) || !project) notFound();
  const item = (await getDictionary(lang)).projectItems[project.slug];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#0A0A0B",
          color: "#EDEDF0",
        }}
      >
        <div style={{ fontSize: 32, color: "#E879F9" }}>~/akbar/projects</div>
        <div style={{ fontSize: 72, fontWeight: 700, marginTop: 16 }}>{item.title}</div>
        <div style={{ fontSize: 32, color: "#8D8D99", marginTop: 20 }}>{item.summary}</div>
        <div style={{ fontSize: 28, color: "#8D8D99", marginTop: 40 }}>{site.name}</div>
      </div>
    ),
    size,
  );
}
