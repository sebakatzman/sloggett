import type { Metadata } from "next";

// Nombre, dirección y URL deben coincidir exactamente con la ficha de Google Maps.
export const site = {
  name: "Hostería Sloggett Ushuaia",
  region: "Ushuaia · Tierra del Fuego",
  address: "Gdor. Ernesto Manuel Campos 1310, V9410AWB Ushuaia, Tierra del Fuego",
  addressDetail: {
    streetAddress: "Gdor. Ernesto Manuel Campos 1310",
    postalCode: "V9410AWB",
    addressLocality: "Ushuaia",
    addressRegion: "Tierra del Fuego",
    addressCountry: "AR",
  },
  whatsapp: "5492901521362",
  phoneDisplay: "+54 9 2901 52-1362",
  email: "reservas@hosteriasloggett.com",
  instagram: "hosteriasloggett",
  facebook: "https://www.facebook.com/HOSTERIASLOGGETTUSHUAIA/",
  bookingUrl: "https://www.booking.com",
  mapQuery: "Hosteria Sloggett, Ushuaia",
  url: "https://sloggett.com.ar",
  // Nota real de Google Maps, confirmada por DKZ Studio (nov. 2026).
  googleRating: 4.3,
  googleReviewCount: 115,
};

export function googleMapsSearchUrl() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;
}

// Foto usada para las tarjetas de Open Graph / Twitter al compartir el sitio (WhatsApp, Instagram, etc).
export const ogImage = {
  url: "/images/vistaalmar.jpeg",
  width: 1280,
  height: 853,
  alt: "Vista al Canal Beagle desde Hostería Sloggett Ushuaia",
};

// Arma el title/description/canonical/openGraph/twitter de una página interna, consistente con el root layout.
// `path` es la ruta de la página (ej. "/reservar") y se usa como URL canónica, así Google trata
// /reservar?habitacion=... como la misma página que /reservar.
export function pageMetadata(path: string, title: string, description: string): Metadata {
  const fullTitle = `${title} · ${site.name}`;
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: fullTitle, description, url, images: [ogImage] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [ogImage.url] },
  };
}

export const bookingEngineOrigin = "https://frame2.hotelpms.io";

const bookingEnginePath =
  "/BookingFrameClient/hotel/08C8CCDB36E34BCF4AABD18FE4E2BCBB/e2d8af9e-82cf-4b24-ba19-fc7b08142f0e/book/rooms";

export type BookingQuery = {
  from?: string;
  to?: string;
  nAdults?: number;
  nChilds?: number;
  nBabies?: number;
};

// Motor de reservas de MiniHotel. Acepta from/to (AAAA-MM-DD), nAdults, nChilds, nBabies.
export function bookingEngineUrl(query: BookingQuery = {}) {
  const params = new URLSearchParams({ currency: "USD", language: "es-ES", rp: "" });
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== "") params.set(key, String(value));
  }
  return `${bookingEngineOrigin}${bookingEnginePath}?${params}`;
}

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export const nav = [
  { href: "/", label: "Inicio" },
  { href: "/habitaciones", label: "Habitaciones" },
  { href: "/reservar", label: "Reservar" },
  { href: "/contacto", label: "Contacto" },
] as const;
