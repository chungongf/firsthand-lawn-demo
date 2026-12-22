export const BASE_PATH = "/firsthand-lawn-demo";
export const SITE_URL = "https://chungongf.github.io/firsthand-lawn-demo";

export const BUSINESS_NAME = "Firsthand Lawn and Landscape, LLC";
export const PHONE_DISPLAY = "(407) 584-3784";
export const PHONE_TEL = "tel:+14075843784";
export const ADDRESS_LINE = "3720 N Orange Blossom Trl, Orlando, FL 32804";
export const ADDRESS_STREET = "3720 N Orange Blossom Trl";
export const ADDRESS_CITY = "Orlando, FL 32804";
export const RATING_BADGE = "5.0 ★ • 99 Public Reviews";
export const MAP_EMBED_SRC =
  "https://maps.google.com/maps?q=3720%20N%20Orange%20Blossom%20Trl%2C%20Orlando%2C%20FL%2032804&z=15&output=embed";

export const DEMO_BANNER =
  "Independent Website Demonstration Concept — Prepared for Firsthand Lawn and Landscape, LLC (Orlando, FL) • Not an official or live business website";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About Us" },
  { href: "/services/", label: "Services" },
  { href: "/service-areas/", label: "Service Areas" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/quote/", label: "Request a Quote" },
  { href: "/contact/", label: "Contact" },
] as const;

export const SERVICE_OPTIONS = [
  "Weekly Lawn Maintenance",
  "Landscape Bed Design & Mulch",
  "Sod Installation",
  "Seasonal Cleanup",
  "Shrub & Hedge Pruning",
] as const;

export function withBasePath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}

export function pageUrl(path: string): string {
  if (path === "/") return `${SITE_URL}/`;
  const trimmed = path.endsWith("/") ? path : `${path}/`;
  return `${SITE_URL}${trimmed.startsWith("/") ? trimmed : `/${trimmed}`}`;
}
