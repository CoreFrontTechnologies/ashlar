import React from "react";

const STAGES = [
  {
    number: "01",
    title: "Bound the review",
    description:
      "Name the systems, the decisions, and the materials the company can show.",
    items: [
      "Systems in scope",
      "Relevant accounts",
      "Decisions to support",
      "Materials available",
      "Review boundaries",
    ],
  },
  {
    number: "02",
    title: "Read that account",
    description:
      "Use the documents and explanations provided. Unauthorized testing is not offered.",
    items: [
      "Documents & policies",
      "Exports & configuration",
      "Team explanations",
      "Evidence gaps marked",
    ],
  },
  {
    number: "03",
    title: "Keep the counts consistent",
    description:
      "Every item in the set is either a note with a severity or an observation without one.",
    items: [
      "Review items",
      "Severity notes where supported",
      "Observations without severity",
      "Arithmetic reconciliation",
    ],
  },
  {
    number: "04",
    title: "Leave a roadmap",
    description:
      "Order the work and map controls only as far as the material goes. The result is a document, not a certificate.",
    items: [
      "Priorities & owners",
      "Control references",
      "Unmapped items visible",
      "Open decisions & next steps",
    ],
  },
];

export function FourStageProcess({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
      {STAGES.map((stage) => (
        <div
          key={stage.number}
          className="flex flex-col justify-between rounded-2xl border border-[#E5DDD0] bg-[#FBF9F4] p-6 transition-colors hover:border-[#C9BBA4]"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex h-8 items-center rounded-full bg-[#F4E7DF] px-3 font-mono text-xs font-medium text-[#A64B17]">
                {stage.number}
              </span>
            </div>
            <h3 className="mt-4 font-editorial text-xl font-medium text-[#17120E]">
              {stage.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4A423A]">
              {stage.description}
            </p>
          </div>

          {detailed && (
            <ul className="mt-5 space-y-1.5 border-t border-[#EAE1D2] pt-4">
              {stage.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-xs text-[#5E564D]"
                >
                  <span className="h-1 w-1 rounded-full bg-[#A64B17]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}
