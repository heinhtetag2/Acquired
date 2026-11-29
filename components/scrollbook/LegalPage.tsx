import Link from "next/link";

/* Terms of Service / Privacy Policy: one readable column on the dark profile page, a short summary up top, then
   numbered sections in plain English. The copy is a draft for the prototype: it describes what the app really does
   today, and needs a lawyer's review (and the real company name and contact) before launch. */

export type LegalSection = { h: string; p: string[] };

export default function LegalPage({ title, updated, summary, sections, other }: {
  title: string; updated: string; summary: string; sections: LegalSection[]; other: { href: string; label: string };
}) {
  return (
    <div className="legal" data-theme="dark">
      <article className="legal__inner">
        <Link href="/settings" className="legal__back t-label-xs">← Settings</Link>
        <h1 className="legal__title">{title}</h1>
        <p className="legal__meta t-label-xs">Last updated {updated}</p>
        <p className="legal__draft">Draft for the Scrollbook prototype. Have it reviewed by a lawyer, and fill in the company details, before launch.</p>
        <p className="legal__summary">{summary}</p>
        <ol className="legal__list">
          {sections.map((s) => (
            <li key={s.h} className="legal__sec">
              <h2>{s.h}</h2>
              {s.p.map((t, i) => <p key={i}>{t}</p>)}
            </li>
          ))}
        </ol>
        <p className="legal__other">See also our <Link href={other.href}>{other.label}</Link>.</p>
      </article>
    </div>
  );
}
