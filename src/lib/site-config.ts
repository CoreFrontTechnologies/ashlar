export const SITE_CONFIG = {
  name: "Ashlar",
  category: "Security and privacy readiness",
  headline: "A written view of security and privacy risk your team can prioritize.",
  supportingPositioning:
    "Ashlar reviews posture, access, cloud settings you can show, privacy processes, backups, and the order of later work. The notes come from your documents and explanations. Unauthorized testing is not offered, and the notes are not a certificate or a legal opinion.",
  philosophy:
    "Make the risk visible. Keep the evidence attached. Give the team an order for what comes next.",
  /**
   * Public domain is not yet confirmed. Configure NEXT_PUBLIC_SITE_URL when deploying
   * to a confirmed production domain.
   */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "",
  legalEntity:
    "Ashlar is a brand of Nxtfluencez LLC, a limited liability company registered in Delaware, United States.",
  addressLines: [
    "8 The Green",
    "STE A",
    "Dover, DE 19901",
    "United States",
  ],
  addressNote:
    "This address is published as the company address supplied for the site. It is not described as a place to visit.",
} as const;

export const MAIN_NAV = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services/" },
  { label: "Industries and use cases", href: "/industries/" },
  { label: "Our approach", href: "/approach/" },
  { label: "Work", href: "/work/" },
  { label: "Insights", href: "/insights/" },
  { label: "About", href: "/about/" },
  { label: "FAQs", href: "/faqs/" },
  { label: "Contact", href: "/contact/" },
] as const;

export const FOOTER_NAV = [
  { label: "Services", href: "/services/" },
  { label: "Industries and use cases", href: "/industries/" },
  { label: "Our approach", href: "/approach/" },
  { label: "Work", href: "/work/" },
  { label: "Insights", href: "/insights/" },
  { label: "About", href: "/about/" },
  { label: "FAQs", href: "/faqs/" },
  { label: "Contact", href: "/contact/" },
  { label: "Privacy and legal notice", href: "/privacy-legal/" },
] as const;
