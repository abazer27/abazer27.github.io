import { notFound } from "next/navigation";
import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { About, Experience, Projects, Resume, Skills } from "@/components/sections";
import { getDictionary } from "@/lib/dictionaries";
import { hasLocale } from "@/lib/i18n";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <>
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
