import type { ReactNode } from "react";

interface Props {
  title: string;
  updated: string;
  intro: string;
  children: ReactNode;
}

export default function LegalPage({ title, updated, intro, children }: Props) {
  return (
    <>
      <section className="bg-forest-800 py-12 text-cream-50 md:py-16">
        <div className="container-wide">
          <h1 className="text-cream-50">{title}</h1>
          <p className="mt-2 text-sm text-cream-100/70">Last updated: {updated}</p>
        </div>
      </section>
      <article className="container-wide max-w-3xl py-12 md:py-16">
        <p className="text-lg leading-relaxed text-foreground/90">{intro}</p>
        <div className="mt-10 space-y-8">{children}</div>
      </article>
    </>
  );
}

interface SectionProps {
  title: string;
  children: ReactNode;
}

export function LegalSection({ title, children }: SectionProps) {
  return (
    <section>
      <h2 className="text-xl text-forest-800 md:text-2xl">{title}</h2>
      <div className="mt-4 space-y-3 leading-relaxed text-foreground/85">{children}</div>
    </section>
  );
}
