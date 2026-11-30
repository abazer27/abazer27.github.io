import { notFound } from "next/navigation";
import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { About, Experience, Projects, Resume, Skills } from "@/components/sections";
import { getDictionary } from "@/lib/dictionaries";
import { hasLocale } from "@/lib/i18n";
import { site } from "@/data/site";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: dict.hero.role,
    url: `${site.url}/${lang}`,
    email: site.email,
    sameAs: [site.socials.github, site.socials.linkedin],
  };

  return (
    <>
      <script
        type="application/ld+json"
        // "<" escaped so content can never close the script tag
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
      <Hero lang={lang} dict={dict} />
      <About lang={lang} dict={dict} />
      <Skills lang={lang} dict={dict} />
      <Projects lang={lang} dict={dict} />
      <Experience lang={lang} dict={dict} />
      <Resume lang={lang} dict={dict} />
      <Contact dict={dict} />
    </>
  );
}
