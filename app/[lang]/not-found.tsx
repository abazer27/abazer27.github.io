import Link from "next/link";
import { lang } from "next/root-params";
import { getDictionary } from "@/lib/dictionaries";
import { defaultLocale, hasLocale } from "@/lib/i18n";

export default async function NotFound() {
  const current = await lang();
  const locale = hasLocale(current) ? current : defaultLocale;
  const dict = await getDictionary(locale);

  return (
    <div className="mx-auto max-w-3xl px-5 py-24 text-center">
      <p className="font-mono text-5xl text-accent">404</p>
      <h1 className="mt-4 text-2xl font-semibold">{dict.notFound.title}</h1>
      <Link href={`/${locale}`} className="mt-6 inline-block text-sm text-muted hover:text-accent">
        ← {dict.notFound.back}
      </Link>
    </div>
  );
}
