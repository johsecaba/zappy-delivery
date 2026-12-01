export type ServicePoint = {
  title: string;
  body: string;
};

export type MenuGroup = "mensajeria";

export type Service = {
  slug: string;
  name: string;
  menuLabel: string;
  menuGroup: MenuGroup;
  /** Una línea para el menú y el pie. */
  summary: string;
  h1: string;
  title: string;
  description: string;
  /**
   * Descripción del JSON-LD cuando no debe seguir la meta description.
   * Evita cambiar el schema de las demás páginas.
   */
  schemaDescription?: string;
  eyebrow: string;
  intro: string;
  points: ServicePoint[];
  extra?: string;
  whatsappMessage: string;
  /** Páginas con plantilla propia. No las genera /servicios/[slug]. */
  dedicated?: boolean;
};

export const services: Service[] = [
  {
    slug: "mensajeria-corporativa",
    name: "Mensajería corporativa",
    menuLabel: "Mensajería Corporativa",
    menuGroup: "mensajeria",
    summary: "Mensajería para empresas e instituciones.",
    h1: "Mensajería corporativa en Panamá para las diligencias de su empresa",
    title: "Mensajería Corporativa en Panamá | Zappy Delivery",
    description:
      "Mensajería corporativa en Panamá para bancos, firmas legales, notarías, inmobiliarias, aseguradoras y clínicas. Documentos y diligencias con seguimiento.",
    eyebrow: "Mensajería para empresas e instituciones",
    intro:
      "Conectamos su oficina con clientes, proveedores y sucursales mediante el retiro y la entrega de documentos, correspondencia y paquetes pequeños. Coordinamos cada solicitud según las necesidades de su industria.",
    points: [],
    whatsappMessage:
      "Hola, quiero hablar sobre mensajería corporativa para mi empresa con Zappy Delivery.",
    dedicated: true,
  },
  {
    slug: "mensajeria-bancaria",
    name: "Mensajería bancaria",
    menuLabel: "Mensajería Bancaria",
    menuGroup: "mensajeria",
    summary: "Mensajería para el sector financiero.",
    h1: "Mensajería bancaria en Panamá para mantener su operación en movimiento",
    title: "Mensajería Bancaria en Panamá | Zappy Delivery",
    description:
      "Mensajería para bancos y financieras en Panamá. Retiro y entrega de documentos, cheques y valija entre sucursales, con atención personalizada y seguimiento.",
    eyebrow: "Mensajería para el sector financiero",
    intro:
      "Coordinamos el retiro y la entrega de documentos, cheques y correspondencia entre sucursales, clientes y oficinas administrativas. Un servicio con atención personalizada y seguimiento para las diligencias diarias de su institución.",
    points: [],
    whatsappMessage:
      "Hola, quiero hablar sobre mensajería bancaria para mi institución con Zappy Delivery.",
    dedicated: true,
  },
  {
    slug: "entregas-comercios-ecommerce",
    name: "Entregas para comercios y e-commerce",
    menuLabel: "Mensajería para Comercios",
    menuGroup: "mensajeria",
    summary: "Entregas que representan a su marca.",
    h1: "Sus productos merecen cuidado. Sus clientes, una entrega profesional.",
    title: "Mensajería en moto para comercios y e-commerce en Panamá | Zappy",
    description:
      "Mensajería en moto para comercios y e-commerce en Panamá. Cuidado para productos delicados, mensajeros con presentación profesional y seguimiento de pedidos.",
    schemaDescription:
      "Entregas para comercios y e-commerce en Panamá. Cuidado para productos delicados, mensajeros con presentación profesional y seguimiento de sus pedidos.",
    eyebrow: "Entregas que representan a su marca",
    intro:
      "Servicio de entregas para comercios y e-commerce en Panamá que cuidan cada detalle. Coordinamos el traslado de productos frágiles o delicados, con mensajeros de presentación profesional y seguimiento desde el retiro hasta la entrega.",
    points: [],
    whatsappMessage:
      "Hola, quiero hablar sobre entregas para mi comercio o e-commerce con Zappy Delivery.",
    dedicated: true,
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function servicesInGroup(group: MenuGroup): Service[] {
  return services.filter((service) => service.menuGroup === group);
}
