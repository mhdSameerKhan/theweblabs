/**
 * Facts about the company. Everything on the site that only you can know lives here.
 * Leave a value empty and the page hides it instead of showing a placeholder.
 */
export const site = {
  name: "The Web Labs",
  description:
    "The Web Labs is a software house. We design, build and run SaaS products, custom software, mobile apps, websites and AI tools.",
  /** Public email address. Shown in the footer and on the contact page when set. */
  email: "",
  /** For example: { label: "Instagram", href: "https://instagram.com/yourname" } */
  social: [] as { label: string; href: string }[],
};

/** Set NEXT_PUBLIC_SITE_URL to the live domain, for example https://example.com */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
