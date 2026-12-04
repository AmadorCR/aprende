import type { ServiceArea, ServiceAreaId } from "@/types/service";

const areaAccents: Record<ServiceAreaId, string> = {
  "aprendizaje-educacion": "bg-[color:var(--color-brand-purple)]",
  "comunicacion-lenguaje": "bg-[color:var(--color-brand-cyan)]",
  "terapia-psicologica": "bg-[color:var(--color-brand-pink)]",
  neuropsicologia: "bg-[#7D75E3]",
  "evaluacion-orientacion": "bg-[#69A1F0]",
};

type ServiceAreasExplorerProps = {
  areas: readonly ServiceArea[];
};

export function ServiceAreasExplorer({ areas }: ServiceAreasExplorerProps) {
  return (
    <div className="space-y-12 sm:space-y-16">
      {areas.map((area) => (
        <section key={area.id} aria-labelledby={`${area.id}-title`}>
          <h3 id={`${area.id}-title`} className="text-2xl font-bold leading-tight text-[color:var(--color-ink)] sm:text-3xl">
            {area.name}
          </h3>
          <p className="mt-3 max-w-3xl text-base leading-7 text-[color:var(--color-muted)]">
            {area.shortDescription}
          </p>

          <ul className="mt-6 grid items-start gap-4 sm:gap-5 lg:grid-cols-2" role="list">
            {area.services.map((service) => (
              <li key={service.id} className="relative overflow-hidden rounded-2xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] lg:last:odd:col-span-2">
                <span className={`absolute inset-x-0 top-0 h-1.5 ${areaAccents[area.id]}`} aria-hidden="true" />
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-6 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[color:var(--color-brand-purple)] sm:p-7 [&::-webkit-details-marker]:hidden">
                    <span>
                      <span className="block text-xl font-semibold leading-snug text-[color:var(--color-ink)] group-hover:text-[color:var(--color-brand-purple-strong)]">
                        {service.name}
                      </span>
                      <span className="mt-3 block text-sm leading-7 text-[color:var(--color-muted)] sm:text-base">
                        {service.shortDescription}
                      </span>
                    </span>
                    <span className="shrink-0 text-xl text-[color:var(--color-brand-purple-strong)]" aria-hidden="true">
                      <span className="group-open:hidden">+</span>
                      <span className="hidden group-open:inline">−</span>
                    </span>
                  </summary>
                  <div id={`${service.id}-detail`} className="space-y-4 border-t border-[color:var(--color-border)] bg-white p-6 text-base leading-7 text-[color:var(--color-muted)] sm:p-7">
                    <p>{service.detail.introduction}</p>
                    <div className="space-y-2">
                      <p className="font-semibold text-[color:var(--color-ink)]">Qué trabajamos</p>
                      <ul className="list-disc space-y-1 pl-5">
                        {service.detail.focus.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <p className="font-semibold text-[color:var(--color-ink)]">Para quién puede ser útil</p>
                      <p>{service.detail.audience}</p>
                    </div>
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
