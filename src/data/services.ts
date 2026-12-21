export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  href: string;
  summary: string;
  whoItIsFor: string;
  jobToBeDone: string;
  included: string[];
  notIncluded: string[];
  deliverables: string[];
  clientSupplies: string[];
  howCarriedOut: string[];
  howMeasured: string;
  relatedSlugs: string[];
  faqs: ServiceFAQ[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "security-posture-review",
    number: "01",
    title: "Security posture review",
    shortTitle: "Security posture",
    href: "/services/security-posture-review/",
    summary:
      "Write down how the company currently handles security decisions, using the systems and practices the company can describe.",
    whoItIsFor:
      "Leaders who need one account of security risk before they commission more specific work.",
    jobToBeDone:
      "Risk stays anecdotal when nobody has written which systems matter, who owns them, and which questions are still open.",
    included: [
      "An inventory of the systems the client chooses to include.",
      "Questions about access, change, backup, and vendor responsibility.",
      "A written view of gaps in that account.",
      "Decisions and owners still required.",
    ],
    notIncluded: [
      "Unauthorized testing is not offered.",
      "A certificate, a legal opinion, or a statement that the company is compliant.",
      "Changes inside production systems, unless a later agreement names them.",
    ],
    deliverables: [
      "Posture memo.",
      "System list as the client described it.",
      "Gap notes.",
      "Open-decision log.",
    ],
    clientSupplies: [
      "The systems they want included.",
      "People who can describe how those systems are run.",
      "Policies or notes they are willing to show.",
    ],
    howCarriedOut: [
      "Agree the systems and the decisions the review should support.",
      "Collect the descriptions and documents the client provides.",
      "Write gaps and open questions without filling them from guesswork.",
      "Review the memo with the people who would act on it.",
    ],
    howMeasured:
      "A useful review names the systems, the gaps, and the open decisions. It is not a score, a certificate, or evidence that risk has been removed.",
    relatedSlugs: ["identity-access-review", "remediation-roadmaps"],
    faqs: [
      {
        question: "Does the review try to enter our systems?",
        answer:
          "No. Unauthorized testing is not offered. The review uses what your team can show and explain.",
      },
      {
        question: "Does the memo mean we met a framework?",
        answer:
          "No. Ashlar does not issue a compliance determination or a certificate.",
      },
    ],
  },
  {
    slug: "identity-access-review",
    number: "02",
    title: "Identity and access review",
    shortTitle: "Identity & access",
    href: "/services/identity-access-review/",
    summary:
      "Review who can reach the accounts and roles the client puts in scope, and where ownership is unclear.",
    whoItIsFor:
      "Companies with staff, administrators, and shared tools that need a clearer access picture.",
    jobToBeDone:
      "Access is hard to discuss when joiners, leavers, shared accounts, and administrator paths live in separate memories.",
    included: [
      "A review method for the accounts and roles the client includes.",
      "Notes on ownership, shared use, and leaver handling as described.",
      "Questions where the evidence is missing.",
      "A prioritized list of access decisions.",
    ],
    notIncluded: [
      "Unauthorized testing is not offered.",
      "Changes to live permissions during the review.",
      "A claim that every account in the company was seen.",
    ],
    deliverables: [
      "Access review notes.",
      "Decision list.",
      "Evidence gaps.",
      "Suggested order for those decisions.",
    ],
    clientSupplies: [
      "An export or walkthrough they are allowed to share.",
      "The names of the systems in scope.",
      "The person who can describe how access is granted and removed.",
    ],
    howCarriedOut: [
      "Limit the review to named systems.",
      "Read the access information the client provides.",
      "Record gaps where a control is not shown.",
      "Order the decisions for a conversation with the owners.",
    ],
    howMeasured:
      "Progress is how completely the notes cover the systems named. A finished review is not proof that access is safe.",
    relatedSlugs: ["cloud-security-review", "security-posture-review"],
    faqs: [
      {
        question: "Will you change roles or reset credentials as part of the review?",
        answer:
          "No. The review records what you show. Changes need a separate agreement and stay with people you authorize.",
      },
      {
        question: "Is this a test of whether accounts can be misused?",
        answer:
          "No. Unauthorized testing is not offered. The work reviews access information you supply.",
      },
    ],
  },
  {
    slug: "cloud-security-review",
    number: "03",
    title: "Cloud security review",
    shortTitle: "Cloud security",
    href: "/services/cloud-security-review/",
    summary:
      "Review the cloud accounts the client includes, using configuration and ownership the client can show.",
    whoItIsFor:
      "Teams running company data in cloud accounts and unsure which settings deserve attention first.",
    jobToBeDone:
      "Cloud risk stays a pile of settings until someone writes which accounts are in scope and which controls the team can explain.",
    included: [
      "A scope list of accounts, projects, or subscriptions.",
      "Review of settings the client exports or displays.",
      "Notes on ownership and intended exposure.",
      "A prioritized set of control questions.",
    ],
    notIncluded: [
      "Unauthorized testing is not offered.",
      "A cloud-vendor certification or a compliance attestation.",
      "Changes to live cloud settings as part of the review.",
    ],
    deliverables: [
      "Cloud review notes.",
      "Account scope list.",
      "Priority questions.",
      "Items that need an owner.",
    ],
    clientSupplies: [
      "Read-only exports or a walkthrough they choose to share.",
      "The accounts that are in bounds.",
      "Someone who can explain which exposure is intentional.",
    ],
    howCarriedOut: [
      "Name the accounts before looking at settings.",
      "Review the exports or screens provided.",
      "Separate intentional exposure from unclear exposure.",
      "Hand back the questions in priority order.",
    ],
    howMeasured:
      "The review is judged by whether each in-scope account has a note and a follow-up owner. It is not an attestation.",
    relatedSlugs: ["identity-access-review", "backup-incident-readiness"],
    faqs: [
      {
        question: "Do you need to probe the cloud account?",
        answer:
          "No. Unauthorized testing is not offered. Bring the exports or walk through the settings you are willing to show.",
      },
      {
        question: "Will the review certify our cloud setup?",
        answer:
          "No. Ashlar does not claim a cloud certification and does not certify your environment.",
      },
    ],
  },
  {
    slug: "privacy-process-assessment",
    number: "04",
    title: "Privacy-process assessment",
    shortTitle: "Privacy process",
    href: "/services/privacy-process-assessment/",
    summary:
      "Describe how the company says it collects, uses, retains, and deletes personal information, and where that account is thin.",
    whoItIsFor:
      "Teams that need a plain-language process note before they ask counsel, or a customer, for a formal review.",
    jobToBeDone:
      "Privacy answers scatter across forms, vendors, and habits. An assessment puts the account in one place and marks what is unknown.",
    included: [
      "A process map of collection, use, retention, and deletion as described by the client.",
      "A list of vendors and tools the client says are involved.",
      "Gaps between the written story and the day-to-day account.",
      "Questions to take to the client's own counsel.",
    ],
    notIncluded: [
      "Unauthorized testing is not offered.",
      "A legal opinion or a claim that a law has been met.",
      "A binding privacy policy drafted as legal advice.",
    ],
    deliverables: [
      "Process map.",
      "Vendor and tool list from the client's account.",
      "Gap list.",
      "Counsel question list.",
    ],
    clientSupplies: [
      "The flows they believe involve personal information.",
      "Notices and internal notes already in use.",
      "The person who owns privacy questions internally.",
    ],
    howCarriedOut: [
      "List the flows and the teams that touch them.",
      "Compare the documents with the verbal account.",
      "Mark conflicts and blanks.",
      "Write questions for counsel without answering them as counsel.",
    ],
    howMeasured:
      "The assessment works when the team can see the stated process and the blanks. It is not a legal conclusion.",
    relatedSlugs: ["security-posture-review", "remediation-roadmaps"],
    faqs: [
      {
        question: "Are you our privacy counsel?",
        answer:
          "No. The deliverable is a process assessment and a question list. It is not a legal opinion.",
      },
      {
        question: "Will you test the site for data exposure?",
        answer:
          "No. Unauthorized testing is not offered. The assessment uses process descriptions and documents you provide.",
      },
    ],
  },
  {
    slug: "backup-incident-readiness",
    number: "05",
    title: "Backup and incident-readiness planning",
    shortTitle: "Backup & incident readiness",
    href: "/services/backup-incident-readiness/",
    summary:
      "Plan how the company would restore important systems, and who would decide what to say if an incident is suspected.",
    whoItIsFor:
      "Teams that have backups, or mean to, and have not written the restore path or the incident roles.",
    jobToBeDone:
      "Backup files and phone lists feel finished until someone asks who last tried a restore and who may speak for the company.",
    included: [
      "An inventory of backups the client says exist.",
      "Restore questions, including whether a restore has been tried.",
      "Role names for an incident conversation.",
      "A discussion agenda the team can walk through in a meeting.",
    ],
    notIncluded: [
      "Unauthorized testing is not offered.",
      "A guarantee that backups will restore, or a recovery-time promise.",
      "A public statement written for a live incident.",
    ],
    deliverables: [
      "Backup inventory from the client's account.",
      "Restore question list.",
      "Incident role sheet.",
      "Discussion agenda.",
    ],
    clientSupplies: [
      "The systems they consider important enough to restore.",
      "What they know about current backups.",
      "The people who would need to be in the room.",
    ],
    howCarriedOut: [
      "List the systems and the backups the client knows about.",
      "Write the restore questions that remain unanswered.",
      "Name roles for decisions and communications.",
      "Walk through the agenda once and record what the team could not answer.",
    ],
    howMeasured:
      "Planning is measured by whether roles and unanswered restore questions are written down. It does not prove that a restore would succeed.",
    relatedSlugs: ["cloud-security-review", "remediation-roadmaps"],
    faqs: [
      {
        question: "Does the session test our systems?",
        answer:
          "No. Unauthorized testing is not offered. The session discusses backups, roles, and decisions using information you provide.",
      },
      {
        question: "Do you promise a recovery time?",
        answer:
          "No. Any recovery-time figure would have to come from your own restore evidence. This service does not publish one.",
      },
    ],
  },
  {
    slug: "remediation-roadmaps",
    number: "06",
    title: "Remediation roadmaps and control mapping",
    shortTitle: "Remediation & control mapping",
    href: "/services/remediation-roadmaps/",
    summary:
      "Turn known findings into an ordered roadmap and map them to controls the client names, without calling that map an audit.",
    whoItIsFor:
      "Teams that already have notes, a review, or a list of worries and need a sequence rather than another pile.",
    jobToBeDone:
      "Findings sit unread when they are not ordered, owned, or tied to a control the company recognizes.",
    included: [
      "Grouping of findings the client provides, or that an Ashlar review produced.",
      "A prioritized roadmap with owners where the client can name them.",
      "A map from those findings to controls the client chooses to reference.",
      "A record of items that do not fit a control yet.",
    ],
    notIncluded: [
      "Unauthorized testing is not offered.",
      "A certification, an audit opinion, or a statement that a control list is satisfied.",
      "Implementing fixes in the client's systems as part of the mapping itself.",
    ],
    deliverables: [
      "Prioritized roadmap.",
      "Control map with the source of each control name.",
      "Unmapped items.",
      "Owner and open-question list.",
    ],
    clientSupplies: [
      "The findings or review notes to be ordered.",
      "Any control list the client wants used, and where it came from.",
      "People who can accept ownership.",
    ],
    howCarriedOut: [
      "Start from the findings the client actually has.",
      "Order them using the constraints and severity notes already recorded.",
      "Map only to controls the client asked to use, and keep the source visible.",
      "Review the roadmap so unmapped items remain visible.",
    ],
    howMeasured:
      "The roadmap is useful when every input item appears once, either mapped or explicitly unmapped. The map is not evidence of compliance.",
    relatedSlugs: ["security-posture-review", "identity-access-review"],
    faqs: [
      {
        question: "Will you certify us against a framework?",
        answer:
          "No. Control mapping records a relationship you asked to see. It is not a certification, a compliance audit, or proof that a control works.",
      },
      {
        question: "Can the roadmap add testing?",
        answer:
          "No. Unauthorized testing is not offered. The roadmap orders findings you already have, or findings from a review Ashlar actually performed.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
