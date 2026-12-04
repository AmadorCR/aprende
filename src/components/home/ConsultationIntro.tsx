import { consultation } from "@/content/consultation";
import { siteConfig } from "@/content/site";
import { createWhatsAppHref } from "@/lib/contact";

const accents = [
  "bg-[color:var(--color-brand-purple)]",
  "bg-[color:var(--color-brand-cyan)]",
  "bg-[color:var(--color-brand-pink)]",
];

export function ConsultationIntro() {
  return (
    <section id={consultation.id} className="scroll-mt-24 bg-white px-4 py-18 sm:px-6 sm:py-22 lg:px-8 lg:py-26" aria-labelledby="consultation-intro-title">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl space-y-4 text-center text-base leading-8 text-[color:var(--color-muted)] sm:text-lg">
          <h2 id="consultation-intro-title" className="text-3xl font-bold leading-tight text-[color:var(--color-ink)] sm:text-4xl">
            {consultation.title}
          </h2>
          {consultation.introduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>

        <ul className="mt-11 grid items-start gap-4 sm:gap-5 lg:grid-cols-12" role="list">
          {consultation.groups.map(({ title, reasons }, index) => (
            <li key={title} className="relative overflow-hidden rounded-2xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] lg:col-span-6 lg:last:odd:col-span-8 lg:last:odd:col-start-3">
              <span className={`absolute inset-x-0 top-0 h-1.5 ${accents[index % accents.length]}`} aria-hidden="true" />
              <details className="group">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-6 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[color:var(--color-brand-purple)] sm:p-7 [&::-webkit-details-marker]:hidden">
                  <span>
                    <span className="block text-xl font-semibold leading-snug text-[color:var(--color-ink)] group-hover:text-[color:var(--color-brand-purple-strong)]">{title}</span>
                    <span className="mt-3 block text-sm leading-7 text-[color:var(--color-muted)] sm:text-base">{reasons[0]}</span>
                  </span>
                  <span className="shrink-0 text-xl text-[color:var(--color-brand-purple-strong)]" aria-hidden="true">
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">−</span>
                  </span>
                </summary>
                <div className="border-t border-[color:var(--color-border)] bg-white p-6 sm:p-7">
                  <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-[color:var(--color-muted)] sm:text-base">
                    {reasons.slice(1).map((reason) => <li key={reason}>{reason}</li>)}
                  </ul>
                </div>
              </details>
            </li>
          ))}
        </ul>

        <details className="mt-4 rounded-2xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] sm:mt-5">
          <summary className="cursor-pointer rounded-2xl px-6 py-5 font-semibold text-[color:var(--color-brand-purple-strong)] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[color:var(--color-brand-purple)] sm:px-7">
            {consultation.contact.title}
          </summary>
          <div className="px-6 pb-6 sm:px-7">
            <div className="space-y-3 text-base leading-7 text-[color:var(--color-muted)]">
              {consultation.contact.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <a
              href={createWhatsAppHref(siteConfig.whatsapp)}
              className="mt-4 inline-flex min-h-12 items-center rounded-full bg-[color:var(--color-brand-purple-strong)] px-6 py-3 font-semibold text-white hover:bg-[color:var(--color-brand-pink-strong)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--color-brand-purple)]"
            >
              Hablar por WhatsApp
            </a>
          </div>
        </details>
      </div>
    </section>
  );
}
