/** Public site settings. Contact values come from env placeholders until replaced. */
export const siteConfig = {
  name: "SDLT Solutions",
  tagline: "Agents that work. Systems that last.",
  url: import.meta.env.VITE_SITE_URL || "https://sdltsolutions.com",
  email: import.meta.env.VITE_CONTACT_EMAIL || "hello@sdltsolutions.com",
  phone: import.meta.env.VITE_PHONE || "+00 00000 00000",
  whatsapp: import.meta.env.VITE_WHATSAPP || "0000000000",
  location: "Location placeholder",
} as const;

export const navLinks = [
  { label: "Products", to: "/products" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

export function getWhatsAppUrl(message?: string) {
  const digits = siteConfig.whatsapp.replace(/\D/g, "");
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${text}`;
}

export function getPhoneHref() {
  return `tel:${siteConfig.phone.replace(/\s+/g, "")}`;
}

export function getEmailHref(subject?: string) {
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : "";
  return `mailto:${siteConfig.email}${query}`;
}
