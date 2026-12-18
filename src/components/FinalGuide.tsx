import { finalGuide as guide } from "../data/finalGuide";
import { ExternalLink } from "./ExternalLink";

/** MISS CIRCLE 2026 ファイナル案内。文言と段階の切り替えは data/finalGuide.ts だけで行う。 */
export function FinalGuide() {
  return (
    <section id="final-guide" aria-labelledby="final-guide-heading" className="scroll-mt-24 px-4 py-6">
      <div className="mx-auto max-w-3xl rounded-3xl border border-apricot/50 bg-paper-card p-5 shadow-card sm:p-6">
        <p className="text-xs font-semibold text-sage-deep">{guide.eyebrow}</p>
        <h2 id="final-guide-heading" className="mt-2 text-lg font-bold tracking-tight text-ink sm:text-2xl">{guide.heading}</h2>
        <p className="mt-3 whitespace-pre-line text-sm leading-7 text-ink">{guide.lead}</p>
        {guide.items.length > 0 ? (
          <ul className="mt-3 space-y-1 rounded-2xl bg-sage-soft/35 p-4 text-sm font-semibold leading-7 text-ink">
            {guide.items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        ) : null}
        <ExternalLink href={guide.cta.url} className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-sage px-5 py-3 text-center text-sm font-semibold text-white hover:bg-sage-deep">{guide.cta.label}</ExternalLink>
        <p className="mt-3 text-xs leading-6 text-ink-muted">{guide.note}</p>
      </div>
    </section>
  );
}
