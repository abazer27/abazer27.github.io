import type { Dictionary } from "@/lib/dictionaries";
import { site } from "@/data/site";
import { ContactForm } from "./contact-form";
import { Reveal } from "./reveal";

export function Contact({ dict }: { dict: Dictionary }) {
  return (
    <section id="contact" className="mx-auto max-w-5xl px-5 py-14">
      <Reveal>
        <h2 className="mb-4 font-mono text-2xl font-semibold">
          <span className="text-accent">#</span> {dict.contact.title}
        </h2>
        <p className="mb-8 text-muted">{dict.contact.text}</p>
        <ContactForm dict={dict.contact} />
      </Reveal>
    </section>
  );
}

export function Footer({ dict }: { dict: Dictionary }) {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm text-muted">
        <p>
          © {site.name}. {dict.footer.rights}
        </p>
        <ul className="flex gap-4">
          <li><a href={site.socials.github} rel="noopener noreferrer" target="_blank" className="hover:text-accent">GitHub</a></li>
          <li><a href={site.socials.linkedin} rel="noopener noreferrer" target="_blank" className="hover:text-accent">LinkedIn</a></li>
          <li><a href={site.socials.email} className="hover:text-accent">Email</a></li>
        </ul>
      </div>
    </footer>
  );
}
