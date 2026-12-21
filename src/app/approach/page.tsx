import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FourStageProcess } from "@/components/FourStageProcess";

export const metadata: Metadata = {
  title: "Our approach",
  description:
    "The review uses documents, exports, and explanations you provide. Unauthorized testing is not offered. Findings stay tied to that material.",
};

const PRINCIPLES = [
  {
    title: "Start from material you can show",
    body: "Notes come from documents, exports, and explanations the company provides. Missing evidence stays marked as missing.",
  },
  {
    title: "Leave testing out",
    body: "Unauthorized testing is not offered. A review is a reading of the account, with owners and open questions.",
  },
  {
    title: "Make the totals add up",
    body: "Severity notes and observations without a severity are both part of the set, and the page shows the arithmetic.",
  },
];

export default function ApproachPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Breadcrumbs items={[{ label: "Our approach" }]} />

      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-wider text-[#A64B17]">
          Method
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-medium tracking-tight text-[#17120E] sm:text-5xl">
          Our approach.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4A423A] sm:text-lg">
          The review uses documents, exports, and explanations you provide.
          Unauthorized testing is not offered. Findings stay tied to that
          material, and items without a severity stay in the total.
        </p>
      </div>

      <div className="mt-12">
        <FourStageProcess detailed />
      </div>

      <div className="mt-16">
        <h2 className="font-editorial text-3xl font-medium text-[#17120E]">
          Supporting principles
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {PRINCIPLES.map((p, idx) => (
            <div
              key={p.title}
              className="rounded-3xl border border-[#2C231C] bg-[#17120E] p-7 text-[#FAF6EE]"
            >
              <span className="font-mono text-xs text-[#C9A286]">
                Principle 0{idx + 1}
              </span>
              <h3 className="mt-3 font-editorial text-2xl font-medium text-[#FAF6EE]">
                {p.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#C9BFAF]">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#DFD5C5] bg-[#FBF9F4] p-8">
        <div>
          <h2 className="font-editorial text-2xl font-medium text-[#17120E]">
            See how the counts reconcile in practice
          </h2>
          <p className="mt-1 text-sm text-[#4A423A]">
            Inspect the fictional 20-item exercise on the Work page.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/work/"
            className="rounded-full border border-[#DDD4C5] bg-white px-5 py-2.5 text-sm font-medium text-[#17120E] transition-colors hover:border-[#A64B17]"
          >
            See an illustrative scenario
          </Link>
          <Link
            href="/contact/"
            className="rounded-full bg-[#A64B17] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#8D3E12]"
          >
            Discuss a security review
          </Link>
        </div>
      </div>
    </div>
  );
}
