export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    id: "what-does-ashlar-do",
    question: "What does Ashlar do?",
    answer:
      "Security and privacy readiness: posture reviews, identity and access reviews, cloud security reviews, privacy-process assessments, backup and incident-readiness planning, and remediation roadmaps with control mapping.",
  },
  {
    id: "unauthorized-testing",
    question: "Do you offer unauthorized testing?",
    answer:
      "No. Unauthorized testing is not offered. Reviews use documents, exports, and explanations you provide.",
  },
  {
    id: "legal-opinion-or-certificate",
    question:
      "Will I receive a legal opinion, a compliance guarantee, or a certificate?",
    answer:
      "No. Ashlar does not provide legal opinions, compliance guarantees, or certifications. A roadmap is not a compliance audit and not proof of certification.",
  },
  {
    id: "client-logos-testimonials",
    question: "Do you publish client logos, testimonials, or a headcount?",
    answer: "No. None are approved for this site.",
  },
  {
    id: "legal-entity",
    question: "Who is the legal entity?",
    answer:
      "Ashlar is a brand of Nxtfluencez LLC, a limited liability company registered in Delaware, United States. The company address is on this site and is not described as a visitor office.",
  },
  {
    id: "how-to-start",
    question: "How do I start?",
    answer:
      "Use the contact page to draft a note. The form does not send email until an inbox is connected, and the page says so. This site does not offer a free audit or a proposal on a fixed clock.",
  },
];
