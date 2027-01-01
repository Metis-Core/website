import type { ReactNode } from 'react';
import PageSection from '@/components/page-section';

export interface LegalSection {
  id: string;
  title: string;
  content: ReactNode;
}

interface LegalDocumentProps {
  title: string;
  summary: string;
  effectiveDate: string;
  sections: LegalSection[];
}

export default function LegalDocument({ title, summary, effectiveDate, sections }: LegalDocumentProps) {
  return (
    <PageSection offsetNav>
      <div className="grid grid-cols-1 lg:grid-cols-[220px_minmax(0,1fr)] gap-8 lg:gap-14">
        <aside className="hidden lg:block">
          <nav aria-label="On this page" className="sticky top-[calc(var(--nav-offset)+1.5rem)]">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)] mb-3">On this page</p>
            <ol className="space-y-2 text-sm">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors">
                    {i + 1}. {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="min-w-0 max-w-3xl">
          <h1 className="text-3xl sm:text-4xl font-bold text-[var(--foreground)]">{title}</h1>
          <p className="mt-2 text-sm text-[var(--muted)]">Effective {effectiveDate}</p>
          <p className="mt-6 text-base leading-relaxed text-[var(--foreground)]">{summary}</p>

          <div className="mt-10 space-y-10">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-[calc(var(--nav-offset)+1.5rem)]">
                <h2 className="text-xl font-semibold text-[var(--foreground)] mb-3">
                  {i + 1}. {s.title}
                </h2>
                <div className="space-y-3 text-[15px] leading-relaxed text-[var(--muted)] [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_strong]:text-[var(--foreground)] [&_a]:underline [&_a]:text-[var(--foreground)]">
                  {s.content}
                </div>
              </section>
            ))}
          </div>
        </article>
      </div>
    </PageSection>
  );
}
