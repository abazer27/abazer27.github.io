import Link from "next/link";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { LangSwitch, ThemeToggle } from "./header-controls";

const sections = ["about", "skills", "projects", "experience", "resume", "contact"] as const;

export function Header({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-2">
        <Link href={`/${lang}`} className="font-mono text-sm font-semibold">
          <span className="text-accent">~/</span>akbar
        </Link>
        <nav
          aria-label="Main"
          className="order-last flex w-full gap-4 overflow-x-auto pb-1 text-sm text-muted md:order-none md:w-auto md:pb-0"
        >
          {sections.map((s) => (
            <Link key={s} href={`/${lang}#${s}`} className="whitespace-nowrap hover:text-fg">
              {dict.nav[s]}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LangSwitch lang={lang} label={dict.common.language} />
          <ThemeToggle label={dict.common.toggleTheme} />
        </div>
      </div>
    </header>
  );
}
