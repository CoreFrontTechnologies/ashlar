export interface InsightArticle {
  slug: string;
  href: string;
  title: string;
  label: string;
  openingStatement: string;
  readingNote: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  relatedSlug: string;
}

export const INSIGHTS: InsightArticle[] = [
  {
    slug: "count-the-unscored-items",
    href: "/insights/count-the-unscored-items/",
    title: "Count the items that do not receive a severity.",
    label: "Method note · 01",
    openingStatement:
      "A review set is readable when the graded notes and the ungraded observations add back to the same total.",
    readingNote: "Illustrative arithmetic from the fictional 20-item exercise.",
    sections: [
      {
        heading: "Why a severity list alone can mislead",
        paragraphs: [
          "A list of high, medium, and low notes can appear complete on its own. When a report only prints the items that received a severity label, a reader cannot tell how many items were actually reviewed.",
          "The reader still needs to know how many items were reviewed in total, which items were left without a severity, and why they remained ungraded.",
        ],
      },
      {
        heading: "Keeping ungraded observations inside the set",
        paragraphs: [
          "Observations without a severity are part of the review set. Sometimes an item is missing an owner, lacks supporting material, or records a structural question rather than a graded finding.",
          "Dropping those items from the count hides open questions and makes the scope look narrower than it was.",
        ],
      },
      {
        heading: "Reconciling the 20-item fictional exercise",
        paragraphs: [
          "Ashlar's fictional scenario on the work page uses 20 access and control items. In that example, the severity mix is 2 high, 5 medium, and 7 low.",
          "Those three counts add to 14. The other 6 of the 20 items are observations without a severity. Putting 14 and 6 together allows a reader to reconcile the entire set back to 20.",
          "These numbers are a teaching layout, not findings from a client, and they are not a certificate.",
        ],
      },
    ],
    relatedSlug: "a-review-is-not-a-certificate",
  },
  {
    slug: "a-review-is-not-a-certificate",
    href: "/insights/a-review-is-not-a-certificate/",
    title: "A readiness review does not certify the company.",
    label: "Boundary note · 02",
    openingStatement:
      "Notes, severity labels, and a roadmap are working papers for a team that needs to understand risk.",
    readingNote: "Working boundaries for readiness documentation.",
    sections: [
      {
        heading: "What a posture memo actually does",
        paragraphs: [
          "A posture memo makes risk easier to discuss. It names systems, owners, and open questions so a leadership or engineering team can decide what to address first.",
          "It does not convert a company into a certified environment, and it does not prove that controls operate effectively across every system.",
        ],
      },
      {
        heading: "Material provided, not unauthorized testing",
        paragraphs: [
          "Ashlar does not offer unauthorized testing. The material in a review comes from exports, policies, configuration views, and explanations provided by the people who run the systems.",
          "Because the notes stay tied to what the company can show, gaps in documentation are recorded as gaps rather than filled in with guesswork.",
        ],
      },
      {
        heading: "Legal questions and roadmaps stay distinct",
        paragraphs: [
          "Legal questions remain with the company's own counsel. A privacy-process assessment can map stated flows and list questions for counsel, but it does not answer those questions as a legal opinion.",
          "In the same way, a prioritized roadmap or a control map is a planning document. It is not a compliance audit or proof of certification.",
        ],
      },
    ],
    relatedSlug: "count-the-unscored-items",
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return INSIGHTS.find((article) => article.slug === slug);
}
