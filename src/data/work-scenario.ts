export interface ScenarioRow {
  figure: string;
  value: number;
  meaning: string;
  tone?: "high" | "medium" | "low" | "neutral" | "unscored";
}

export const WORK_SCENARIO = {
  notice:
    "Illustrative scenario — not a real client engagement or reported result.",
  title: "A control review for an example small SaaS company.",
  subtitle:
    "Example small SaaS company, not a client. This fictional company shows how a security and privacy readiness review could be counted and written up. It is not an Ashlar client. The counts come from a fictional exercise.",
  challenge:
    "The fictional company could not list who had access to important systems, which backups had been tried, or which notes should be discussed first.",
  assumptions: [
    "The exercise reviews 20 access and control items chosen for the example.",
    "Severity labels are notes inside that exercise.",
    "No system was changed.",
    "Unauthorized testing is not part of the example.",
    "The write-up is not a legal opinion and not a compliance determination.",
  ],
  strategy:
    "Read the 20 items, attach a severity note only where the fictional review supports one, and leave the rest as observations without a severity. Put the full set on a prioritized roadmap.",
  scopeAndDeliverables: [
    "Review of 20 access and control items.",
    "Severity notes where a severity was assigned.",
    "Observations recorded without a severity.",
    "A prioritized roadmap.",
  ],
  timeline:
    "The example is one review cycle: collect the 20 items, write the notes, then order a roadmap. No duration is offered as a response-time promise.",
  whatWouldBeMeasured: [
    "The count of items reviewed.",
    "The count of notes at each severity.",
    "The count of observations without a severity.",
    "Whether the roadmap includes every item in the set.",
  ],
  tableRows: [
    {
      figure: "Access and control items in the exercise",
      value: 20,
      meaning: "The full set reviewed in this fictional example.",
      tone: "neutral",
    },
    {
      figure: "High severity notes",
      value: 2,
      meaning: "Labels inside the fictional exercise, not a test certificate.",
      tone: "high",
    },
    {
      figure: "Medium severity notes",
      value: 5,
      meaning: "Labels inside the fictional exercise.",
      tone: "medium",
    },
    {
      figure: "Low severity notes",
      value: 7,
      meaning: "Labels inside the fictional exercise.",
      tone: "low",
    },
    {
      figure: "Items with a severity",
      value: 14,
      meaning:
        "2 high, plus 5 medium, plus 7 low. The calculation shows the addition.",
      tone: "neutral",
    },
    {
      figure: "Observations without a severity",
      value: 6,
      meaning:
        "The other 6 of the 20 items. They are in the review and do not have a severity.",
      tone: "unscored",
    },
  ] as ScenarioRow[],
  calculationSteps: [
    "The fictional exercise reviews 20 access and control items. The severity mix is 2 high, 5 medium, and 7 low.",
    "2 plus 5 plus 7 equals 14, so 14 items carry a severity.",
    "20 minus 14 equals 6, and those other 6 of the 20 are observations without a severity.",
    "14 plus 6 equals 20, which matches the review set.",
    "These counts describe a fictional exercise. They are not a penetration-test certificate, a legal opinion, a compliance audit, or proof of certification.",
  ],
  limitations: [
    "The company and the counts are invented for the layout.",
    "Severity words are notes in the example, not an external certificate score.",
    "Unauthorized testing is not offered, and none is described here.",
    "A roadmap does not show that any fix was made.",
    "The table is not a penetration-test certificate, legal opinion, compliance audit, or proof of certification.",
  ],
  lessons: [
    "Count every item in the set, including items that do not receive a severity.",
    "Show the addition so a reader can see that 2, 5, and 7 do not by themselves equal 20.",
    "A prioritized roadmap is a sequence for discussion, not a certificate.",
  ],
  evidenceRequired: [
    "The list of 20 items and the notes, if this were a real review.",
    "The roadmap and the date it was handed over.",
    "A statement of work that describes a review of materials the company provided.",
    "Permission to name the company, if it were real.",
  ],
} as const;
