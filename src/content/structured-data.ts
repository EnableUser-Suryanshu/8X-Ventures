/**
 * The schema.org markup search engines and AI crawlers read about 8X, exactly
 * as the client supplied it ("8X schema.json", December 2026). Nothing here is
 * shown on the page. It names the fund's founding year, its SEBI category and
 * Chirag's role and profile, so a change to any of those on the site belongs
 * here too.
 */
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "8X Ventures",
  url: "https://www.8xventures.co/",
  description: "SEBI-registered Category II AIF backing early-stage DeepTech startups in India.",
  foundingDate: "2021",
  founder: {
    "@type": "Person",
    name: "Chirag Gupta",
    jobTitle: "Managing Partner",
    url: "https://www.8xventures.co/team/chirag-gupta",
    sameAs: "https://www.linkedin.com/in/chirag-gupta/",
  },
  sameAs: [
    "https://in.linkedin.com/company/8xventures",
    "https://www.crunchbase.com/organization/8x-ventures",
    "https://tracxn.com/d/venture-capital/8x-ventures/__cTuFolsYtbirhwvnjrtKi2cE7PWBplrod3VJ7fyr26I",
  ],
} as const;
