export type Highlight = {
  id: string;
  title: string;
  description: string;
  label?: string;
  additionalParagraphs?: readonly string[];
  linkLabel?: string;
  image?: {
    src: string;
    alt: string;
  };
  href: string | null;
  enabled: boolean;
  startDate?: string;
  endDate?: string;
  order: number;
};

export const highlights = [
  {
    id: "becas-neae",
    label: "Ayudas y becas",
    title: "Becas NEAE: acompañamos a tu familia",
    description: "En Aprende te orientamos sobre las ayudas destinadas al alumnado con necesidades específicas de apoyo educativo.",
    additionalParagraphs: [
      "Te ayudamos a conocer los requisitos, resolver tus dudas y planificar la intervención educativa que tu hijo o hija necesita.",
      "Infórmate sobre futuras convocatorias.",
    ],
    href: "/becas-neae",
    linkLabel: "Solicita información",
    enabled: true,
    order: 1,
  },
  {
    id: "demo-agenda",
    title: "DEMO · Apertura de agenda",
    description: "Ejemplo de destacado para comunicar la apertura de agenda.",
    image: {
      src: "/images/highlights/demo-agenda.svg",
      alt: "Gráfico demo para apertura de agenda",
    },
    href: null,
    enabled: true,
    startDate: "2026-01-01",
    endDate: "2027-12-31",
    order: 2,
  },
  {
    id: "demo-taller",
    title: "DEMO · Taller en Aprende",
    description: "Ejemplo de destacado para comunicar una actividad del centro.",
    image: {
      src: "/images/highlights/demo-taller.svg",
      alt: "Gráfico demo para taller en Aprende",
    },
    href: null,
    enabled: true,
    startDate: "2026-01-01",
    endDate: "2027-12-31",
    order: 3,
  },
] as const satisfies readonly Highlight[];
