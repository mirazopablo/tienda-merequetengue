export interface StoreConfig {
  storeName: string;
  tagline: string;
  description: string;
  locale: string;
  currency: string;
  logoPath: string;
  ogImagePath?: string;
  faviconPath?: string;
  useMockCatalog?: boolean;
  whatsappDemoNumber: string;
  bankDemo: {
    bankName: string;
    accountHolder: string;
    alias: string;
    cbu: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaLabel: string;
  };
  searchPlaceholder: string;
  features?: {
    wholesaleNotice?: {
      enabled: boolean;
      title: string;
      description: string;
    };
    customOrders?: {
      enabled: boolean;
      title: string;
      description: string;
      ctaLabel: string;
    };
  };
  socials: {
    instagramUrl?: string;
    facebookUrl?: string;
  };
}

/**
 * White-label configuration for Detalles y Creaciones Palala.
 */
export const storeConfig: StoreConfig = {
  storeName: "Merequetengue",
  tagline: "Detalles y Creaciones",
  description:
    "Piezas artesanales en yeso, flores de tela e impresiones personalizadas. Venta minorista y mayorista a pedido.",
  locale: "es-AR",
  currency: "ARS",
  logoPath: "/brand/merequetengue-1_1.jpeg",
  ogImagePath: "/brand/merequetengue-og.jpeg",
  faviconPath: "/brand/merequetengue-favicon.jpeg",
  useMockCatalog: false,
  whatsappDemoNumber: "5491100000000",
  bankDemo: {
    bankName: "Banco Ejemplo",
    accountHolder: "Merequetengue Detalles y Creaciones",
    alias: "MEREQUETENGUE.DECO",
    cbu: "0000000000000000000000",
  },
  hero: {
    eyebrow: "Hecho a mano · Minorista y Mayorista",
    title: "Detalles artesanales en yeso, tela e impresiones",
    subtitle:
      "Arbolitos, macetitas, portavelas en yeso, flores de tela y diseños impresos personalizados. Cada pieza se elabora con dedicación.",
    ctaLabel: "Ver catálogo",
  },
  searchPlaceholder: "Buscar arbolitos, macetas, flores...",
  features: {
    wholesaleNotice: {
      enabled: true,
      title: "Pedidos por mayor (elaboración artesanal)",
      description:
        "Al ser piezas hechas a mano una por una, los pedidos mayoristas y souvenirs requieren tiempo de elaboración y secado. Consultanos disponibilidad y plazos estimados antes de confirmar.",
    },
    customOrders: {
      enabled: true,
      title: "Impresiones personalizadas",
      description:
        "¿Necesitás tarjetas, etiquetas, cuadros o recuerdos con tu diseño o dedicatoria? Armamos impresiones a medida para combinar con tus piezas de yeso y flores de tela.",
      ctaLabel: "Consultar diseño personalizado",
    },
  },
  socials: {},
};
