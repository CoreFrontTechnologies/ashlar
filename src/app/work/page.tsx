import type { Metadata } from "next";
import Link from "next/link";
import { AlertCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { WORK_SCENARIO } from "@/data/work-scenario";

export const metadata: Metadata = {
  title: "Illustrative scenario — Work",
  description:
    "Illustrative scenario — not a real client engagement or reported result. A fictional 20-item exercise showing how a security and privacy readiness review is counted.",
};

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Breadcrumbs items={[{ label: "Work" }]} />

      {/* Prominent Notice */}
      <div
        role="note"
        className="mb-8 flex items-start gap-3 rounded-2xl border border-[#E6C5B0] bg-[#FAF0E8] px-5 py-4 text-sm text-[#6E2F0C]"
      >
        <AlertCircle
          className="mt-0.5 h-5 w-5 shrink-0 text-[#A64B17]"
          aria-hidden="true"
        />
        <p className="font-semibold text-[#17120E]">
          {WORK_SCENARIO.notice}
        </p>
      </div>

      {/* Header */}
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-wider text-[#A64B17]">
          Fictional exercise
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-medium tracking-tight text-[#17120E] sm:text-5xl">
          {WORK_SCENARIO.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4A423A] sm:text-lg">
          {WORK_SCENARIO.subtitle}
        </p>
      </div>

      {/* Challenge & Strategy */}
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-[#DFD5C5] bg-[#FBF9F4] p-7">
          <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-[#A64B17]">
            Challenge
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#17120E]">
            {WORK_SCENARIO.challenge}
          </p>
        </div>
        <div className="rounded-3xl border border-[#DFD5C5] bg-[#FBF9F4] p-7">
          <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-[#A64B17]">
            Strategy
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#17120E]">
            {WORK_SCENARIO.strategy}
          </p>
        </div>
      </div>

      {/* Starting Assumptions, Scope, Timeline, What Would Be Measured */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[#DFD5C5] bg-white p-7">
          <h2 className="font-editorial text-2xl font-medium text-[#17120E]">
            Starting assumptions
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#3F3831]">
            {WORK_SCENARIO.assumptions.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A64B17]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[#DFD5C5] bg-white p-7">
          <h2 className="font-editorial text-2xl font-medium text-[#17120E]">
            Scope and deliverables
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#3F3831]">
            {WORK_SCENARIO.scopeAndDeliverables.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A64B17]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[#DFD5C5] bg-white p-7">
          <h2 className="font-editorial text-2xl font-medium text-[#17120E]">
            Timeline
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#3F3831]">
            {WORK_SCENARIO.timeline}
          </p>
        </div>

        <div className="rounded-2xl border border-[#DFD5C5] bg-white p-7">
          <h2 className="font-editorial text-2xl font-medium text-[#17120E]">
            What would be measured
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#3F3831]">
            {WORK_SCENARIO.whatWouldBeMeasured.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A64B17]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Scenario Table */}
      <section className="mt-12 rounded-3xl border border-[#DFD5C5] bg-[#FBF9F4] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#A64B17]">
              Scenario table (fictional exercise)
            </p>
            <h2 className="mt-1 font-editorial text-2xl font-medium text-[#17120E] sm:text-3xl">
              20-item count breakdown
            </h2>
          </div>
          <span className="rounded-full border border-[#DFD5C5] bg-white px-3 py-1 font-mono text-xs text-[#5E564D]">
            Labels belong only to this fictional exercise
          </span>
        </div>

        {/* Desktop Table */}
        <div className="mt-6 hidden overflow-hidden rounded-2xl border border-[#E5DDD0] bg-white md:block">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#E5DDD0] bg-[#FAF6EE] font-mono text-xs uppercase tracking-wider text-[#5E564D]">
              <tr>
                <th scope="col" className="px-6 py-4 font-medium">
                  Sample figure
                </th>
                <th scope="col" className="px-6 py-4 text-right font-medium">
                  Value
                </th>
                <th scope="col" className="px-6 py-4 font-medium">
                  What it means
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE1D2]">
              {WORK_SCENARIO.tableRows.map((row) => (
                <tr key={row.figure} className="hover:bg-[#FAF6EE]/60">
                  <td className="px-6 py-4 font-medium text-[#17120E]">
                    {row.figure}
                  </td>
                  <td className="px-6 py-4 text-right font-mono text-base font-semibold text-[#17120E]">
                    {row.value}
                  </td>
                  <td className="px-6 py-4 text-[#4A423A]">{row.meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="mt-6 space-y-3 md:hidden">
          {WORK_SCENARIO.tableRows.map((row) => (
            <div
              key={row.figure}
              className="rounded-2xl border border-[#E5DDD0] bg-white p-4"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-sm font-medium text-[#17120E]">
                  {row.figure}
                </span>
                <span className="font-mono text-lg font-semibold text-[#A64B17]">
                  {row.value}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4A423A]">
                {row.meaning}
              </p>
            </div>
          ))}
        </div>

        {/* Arithmetic Reconciliation */}
        <div className="mt-8 rounded-2xl border border-[#2C231C] bg-[#17120E] p-6 text-[#FAF6EE]">
          <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-[#C9A286]">
            How the sample numbers are calculated
          </h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-[#2E251E] bg-[#221B16] p-4 font-mono">
              <div className="text-xs text-[#A89B8C]">Severity items</div>
              <div className="mt-1 text-lg text-[#FAF6EE]">2 + 5 + 7 = 14</div>
            </div>
            <div className="rounded-xl border border-[#2E251E] bg-[#221B16] p-4 font-mono">
              <div className="text-xs text-[#A89B8C]">Without severity</div>
              <div className="mt-1 text-lg text-[#FAF6EE]">20 − 14 = 6</div>
            </div>
            <div className="rounded-xl border border-[#2E251E] bg-[#221B16] p-4 font-mono">
              <div className="text-xs text-[#A89B8C]">Reconciled total</div>
              <div className="mt-1 text-lg text-[#C9A286]">14 + 6 = 20</div>
            </div>
          </div>
          <div className="mt-4 space-y-2 text-sm leading-relaxed text-[#D8CFC4]">
            {WORK_SCENARIO.calculationSteps.map((step) => (
              <p key={step}>{step}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Limitations, Lessons, Evidence Required */}
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-[#DFD5C5] bg-white p-7">
          <h2 className="font-editorial text-2xl font-medium text-[#17120E]">
            Limitations
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#3F3831]">
            {WORK_SCENARIO.limitations.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#786F65]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[#DFD5C5] bg-white p-7">
          <h2 className="font-editorial text-2xl font-medium text-[#17120E]">
            Lessons this example is meant to show
          </h2>
          <ol className="mt-4 space-y-2.5 text-sm text-[#3F3831]">
            {WORK_SCENARIO.lessons.map((item, idx) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="font-mono text-xs font-medium text-[#A64B17]">
                  0{idx + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-2xl border border-[#DFD5C5] bg-white p-7">
          <h2 className="font-editorial text-2xl font-medium text-[#17120E]">
            Evidence required to publish this as a real case study
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#3F3831]">
            {WORK_SCENARIO.evidenceRequired.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A64B17]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#DFD5C5] bg-[#FBF9F4] p-8">
        <div>
          <h2 className="font-editorial text-2xl font-medium text-[#17120E]">
            Want to structure a review for your own systems?
          </h2>
          <p className="mt-1 text-sm text-[#4A423A]">
            Tell us which systems you want reviewed and which decision the
            review should support.
          </p>
        </div>
        <Link
          href="/contact/"
          className="rounded-full bg-[#A64B17] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#8D3E12]"
        >
          Discuss a security review
        </Link>
      </div>
    </div>
  );
}
