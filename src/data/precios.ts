/**
 * Precios publicados de mensajería corporativa.
 * Los montos salen de la tabla entregada. No inventar cuotas.
 * Zappy A tu medida no tiene precio publicado.
 */

export type PlanPrice = {
  amount: string;
  currency: "PAB";
  display: string;
};

export type PricePlan = {
  id: "uno" | "plus" | "dedicado";
  name: string;
  highlighted: boolean;
  monthly: PlanPrice;
  diligencias: string;
  perDiligencia?: PlanPrice;
  shipping: string;
  evidence: string;
  returns: string;
  promo: string[];
  promoPrice?: PlanPrice & { unitText: string };
  ctaLabel: string;
  whatsappMessage: string;
};

export type CustomPlan = {
  id: "medida";
  name: string;
  lead: string;
  questions: readonly string[];
  ctaLabel: string;
  whatsappMessage: string;
};

export const trackingLabel = "Seguimiento";
export const tracking = "Monitoreo por Zappy que libera tu tiempo.";

export const promoHeading = "Promo Cliente Nuevo";
export const promoNote =
  "La promo de cliente nuevo aplica solo por pago completo por adelantado.";

const documents = "Tus documentos, facturas, valijas, cheques, etc.";
const signature = "Toma de firma y fotos de evidencia.";
const freeReturn = "Incluye retorno de documentos gratis.";

export const plans: PricePlan[] = [
  {
    id: "uno",
    name: "Zappy Empresarial Uno",
    highlighted: false,
    monthly: { amount: "199.00", currency: "PAB", display: "B/.199.00" },
    diligencias: "40",
    perDiligencia: { amount: "4.98", currency: "PAB", display: "B/.4.98" },
    shipping: documents,
    evidence: signature,
    returns: freeReturn,
    promo: ["10 entregas adicionales gratis.", "Primer mes: B/.179.10 x 50 diligencias."],
    promoPrice: {
      amount: "179.10",
      currency: "PAB",
      display: "B/.179.10",
      unitText: "primer mes, 50 diligencias",
    },
    ctaLabel: "Consultar Plan Uno",
    whatsappMessage:
      "Hola, quiero consultar Zappy Empresarial Uno de mensajería corporativa con Zappy Delivery.",
  },
  {
    id: "plus",
    name: "Zappy Empresarial Plus",
    highlighted: true,
    monthly: { amount: "499.00", currency: "PAB", display: "B/.499.00" },
    diligencias: "120",
    perDiligencia: { amount: "4.16", currency: "PAB", display: "B/.4.16" },
    shipping: documents,
    evidence: signature,
    returns: freeReturn,
    promo: ["20 entregas adicionales gratis.", "Primer mes: B/.449.10 x 140 diligencias."],
    promoPrice: {
      amount: "449.10",
      currency: "PAB",
      display: "B/.449.10",
      unitText: "primer mes, 140 diligencias",
    },
    ctaLabel: "Consultar Plan Plus",
    whatsappMessage:
      "Hola, quiero consultar Zappy Empresarial Plus de mensajería corporativa con Zappy Delivery.",
  },
  {
    id: "dedicado",
    name: "Zappy Mensajero Dedicado",
    highlighted: false,
    monthly: { amount: "1499.00", currency: "PAB", display: "B/.1,499.00" },
    diligencias: "Todo el día laboral",
    shipping: "Capacitado y presentado para brindar profesionalismo.",
    evidence: "Alta adecuación a tus necesidades específicas.",
    returns: "Entregas ilimitadas durante horario.",
    promo: ["3 días adicionales sin costo."],
    ctaLabel: "Consultar Plan Dedicado",
    whatsappMessage:
      "Hola, quiero consultar Zappy Mensajero Dedicado de mensajería corporativa con Zappy Delivery.",
  },
];

export const customPlan: CustomPlan = {
  id: "medida",
  name: "Zappy A tu medida",
  lead: "Dinos tus requerimientos",
  questions: [
    "¿Cuántas diligencias requieres?",
    "¿A qué zonas o destinos?",
    "¿De qué tamaño son tus paquetes?",
    "¿Qué experiencia quieres brindar a tus clientes?",
  ],
  ctaLabel: "Consultar Plan A la Medida",
  whatsappMessage:
    "Hola, quiero consultar Zappy A tu medida de mensajería corporativa con Zappy Delivery.",
};

export const pricingTitle = "Precios de mensajería corporativa en Panamá | Zappy Delivery";

export const pricingDescription =
  "Planes de mensajería corporativa en Panamá: Zappy Empresarial Uno B/.199.00, Zappy Empresarial Plus B/.499.00 y Zappy Mensajero Dedicado B/.1,499.00 al mes. Promo de cliente nuevo por pago adelantado.";
