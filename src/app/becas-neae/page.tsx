import type { Metadata } from "next";

import { siteConfig } from "@/content/site";
import { createWhatsAppHref } from "@/lib/contact";

const title = "Becas NEAE: información y orientación para las familias";

export const metadata: Metadata = {
  title,
  description: "Consulta los requisitos, las cuantías y los plazos de las ayudas NEAE y descubre cómo puede orientarte Aprende.",
};

const sections = [
  {
    title: "¿Quién puede solicitar estas ayudas?",
    beforeList: "El alumnado que presente alguna de las siguientes condiciones y cumpla los requisitos establecidos en la convocatoria oficial:",
    items: [
      "Discapacidad igual o superior al 25 %.",
      "Trastorno del espectro autista (TEA).",
      "Trastornos graves de conducta.",
      "Trastornos graves de la comunicación y del lenguaje.",
      "Altas capacidades intelectuales.",
    ],
    paragraphs: ["El alumnado con TDAH también podrá acceder a estas ayudas cuando reúna las condiciones específicas establecidas en la convocatoria."],
  },
  {
    title: "¿Cuál es la cuantía de las becas NEAE?",
    beforeList: "Durante el curso 2026-2027, las ayudas contemplan, entre otras, las siguientes cuantías:",
    items: [
      "Reeducación pedagógica: hasta 913 €.",
      "Reeducación del lenguaje: hasta 913 €.",
      "Programas específicos para alumnado con altas capacidades intelectuales: hasta 913 €.",
      "Subsidio para gastos adicionales de carácter general: 400 €.",
    ],
    paragraphs: [
      "También existen ayudas destinadas al transporte, comedor, material escolar, enseñanza y residencia.",
      "Las cuantías concedidas dependerán de las necesidades del alumnado y del cumplimiento de los requisitos correspondientes.",
    ],
  },
  {
    title: "¿Cuándo se abrirá la próxima convocatoria 2027-2028?",
    paragraphs: [
      "Las fechas oficiales del curso 2027-2028 están pendientes de publicación. Puedes consultar el portal de becas del Ministerio para conocer el plazo cuando se anuncie.",
      "Desde Aprende informaremos a las familias cuando se publiquen las fechas oficiales.",
      "Recomendamos no esperar hasta el último momento para preparar la documentación necesaria.",
    ],
  },
  {
    title: "¿Cuándo se cobrarán las becas del curso 2026-2027?",
    paragraphs: [
      "El plazo ordinario de solicitud finalizó el pasado 10 de septiembre de 2026.",
      "Actualmente, las solicitudes pueden encontrarse en diferentes fases de revisión, tramitación, resolución o abono.",
      "El pago dependerá del estado de tramitación de cada expediente.",
    ],
  },
  {
    title: "¿Cómo puedo consultar el estado de mi beca?",
    paragraphs: [
      "Puedes consultar el estado de tu solicitud accediendo a la sede electrónica del Ministerio de Educación, dentro de los apartados «Mis expedientes» y «Mis notificaciones».",
      "Es importante revisar periódicamente estos apartados, ya que podrían solicitarte documentación adicional o comunicarte la resolución de tu ayuda.",
    ],
  },
  {
    title: "¿Puedo solicitar la beca fuera de plazo?",
    paragraphs: [
      "Excepcionalmente, durante el curso 2026-2027 podrán admitirse solicitudes fuera del plazo ordinario cuando se acredite documentalmente que la necesidad ha aparecido después del cierre de la convocatoria, no pueda demorarse y haya surgido antes del 31 de enero de 2027.",
      "Estas solicitudes están sujetas a valoración por parte de la administración competente.",
    ],
  },
  {
    title: "¿Cómo podemos ayudarte desde Aprende?",
    items: [
      "Información y orientación sobre las becas NEAE.",
      "Asesoramiento sobre los requisitos y la documentación necesaria.",
      "Acompañamiento durante el proceso de solicitud.",
      "Valoración de las necesidades educativas del alumnado.",
      "Diseño de programas de intervención individualizados.",
      "Seguimiento de la evolución y del aprendizaje.",
      "Orientación y acompañamiento a las familias.",
    ],
  },
];

const officialLinks = [
  ["Información oficial sobre las becas NEAE", "https://www.becaseducacion.gob.es/becas-y-ayudas/ayudas-apoyo-educativo/como-solicitarla.html"],
  ["Sede electrónica para solicitar la beca y consultar su estado", "https://sede.educacion.gob.es/"],
  ["Información de la Junta de Andalucía", "https://www.juntadeandalucia.es/educacion/portales/becas-ayudas/ayudas/educacion-especial/solicitud-e-impresos"],
  ["Convocatoria del curso 2026-2027 en el BOE", "https://www.boe.es/buscar/doc.php?id=BOE-B-2026-14562"],
];

export default function GrantsPage() {
  const headingClass = "text-2xl font-bold leading-tight text-[color:var(--color-ink)] sm:text-3xl";

  return (
    <main className="bg-white px-4 py-12 sm:px-6 sm:py-16">
      <article className="mx-auto max-w-3xl space-y-9 text-base leading-7 text-[color:var(--color-muted)]">
        <header className="space-y-4">
          <h1 className="text-3xl font-bold leading-tight text-[color:var(--color-ink)] sm:text-5xl">{title}</h1>
          <p className="text-sm">Última actualización: <time dateTime="2026-12">diciembre de 2026</time>.</p>
          <p>Las becas NEAE son ayudas económicas del Ministerio de Educación, Formación Profesional y Deportes destinadas al alumnado con necesidades específicas de apoyo educativo. Su finalidad es facilitar el acceso a los recursos y apoyos especializados que necesita para favorecer su desarrollo y aprendizaje.</p>
        </header>

        {sections.map((section) => (
          <section key={section.title} className="space-y-3">
            <h2 className={headingClass}>{section.title}</h2>
            {section.beforeList ? <p>{section.beforeList}</p> : null}
            {section.items ? (
              <ul className="list-disc space-y-1 pl-6">
                {section.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            ) : null}
            {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
        ))}

        <section className="space-y-3">
          <h2 className={headingClass}>Enlaces oficiales de interés</h2>
          <ul className="list-disc space-y-2 pl-6">
            {officialLinks.map(([label, href]) => (
              <li key={href}>
                <a className="text-[color:var(--color-brand-purple-strong)] underline underline-offset-4" href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-4 rounded-2xl bg-[color:var(--color-surface)] p-5 sm:p-8">
          <h2 className={headingClass}>¿Tienes dudas? Estamos para ayudarte</h2>
          <p>En Aprende sabemos que los trámites administrativos pueden resultar complicados para las familias. Por eso, queremos acompañarte y facilitarte el acceso a la información necesaria.</p>
          <p>Contacta con nuestro equipo y te orientaremos de manera personalizada.</p>
          <p>Cada persona aprende de una manera diferente. Nuestro compromiso es ayudarle a encontrar su propio camino.</p>
          <a
            href={createWhatsAppHref(siteConfig.whatsapp)}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[color:var(--color-brand-purple-strong)] px-6 py-3 text-center font-semibold text-white hover:bg-[color:var(--color-brand-pink-strong)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--color-brand-purple)]"
          >
            Hablar por WhatsApp
          </a>
        </section>
        <p className="text-sm">Aprende no interviene en la concesión ni en el abono de las ayudas.</p>
      </article>
    </main>
  );
}
