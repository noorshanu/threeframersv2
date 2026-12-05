export const SITE_NAME = "Thr33 Frames";

export const SITE_DESCRIPTION =
  "Short-form and long-form video editing for founders, podcasters and experts. Retainers from $900/mo. Book a call.";

/** Primary production domain (live site). Set NEXT_PUBLIC_SITE_URL in deploy env if needed. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.thr33framess.com";

export const CONTACT_EMAIL = "connectwith@thr33framess.com";
export const CONTACT_PHONE = "+919669223715";
export const CONTACT_PHONE_DISPLAY = "+91 96692 23715";
export const CONTACT_WHATSAPP_URL = `https://wa.me/${CONTACT_PHONE.replace(/\D/g, "")}`;
export const CONTACT_LINKEDIN_URL =
  process.env.NEXT_PUBLIC_LINKEDIN_URL ??
  "https://www.linkedin.com/company/thr33framess/";
export const CDN_BASE =
  "https://cdn.prod.website-files.com/6778043699a2f913f47628dd";

export const ASSETS = {
  logo: "/logo.png",
  favicon: "/fav.png",
  webclip: "/logo.png",
  ogImage: "/og-image.png",
  heroGradient: `${CDN_BASE}/68ce5f7fbf72d4300ecf5d59_Clip path group (1).avif`,
  reviewsBg: `${CDN_BASE}/68ce5f7fbf72d4300ecf5d59_Clip path group (1).avif`,
} as const;

export const NAV_LINKS = [
  { label: "Process", href: "#section_process" },
  { label: "Solutions", href: "#section_solutions" },
  { label: "Work", href: "#section_work" },
  { label: "Testimonials", href: "#section_testimonials" },
] as const;

export const FOOTER_LINKS = [
  { label: "Process", href: "#section_process" },
  { label: "Portfolio", href: "#section_work" },
  { label: "Testimonials", href: "#section_testimonials" },
  { label: "FAQs", href: "#section_faq" },
] as const;

export const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/thr33frames/",
  },
  {
    label: "LinkedIn",
    href: CONTACT_LINKEDIN_URL,
  },
] as const;
