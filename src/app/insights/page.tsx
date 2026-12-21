import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { INSIGHTS } from "@/data/insights";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Practical notes from the way Ashlar structures security and privacy readiness reviews.",
};

export default function InsightsOverviewPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Breadcrumbs items={[{ label: "Insights" }]} />

      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-wider text-[#A64B17]">
          Editorial notes
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-medium tracking-tight text-[#17120E] sm:text-5xl">
          Practical notes from the way we would run the work.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4A423A] sm:text-lg">
          These notes explain how Ashlar counts review items, handles
          ungraded observations, and keeps readiness documentation distinct from
          certification or legal advice.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {INSIGHTS.map((article) => (
          <Link
            key={article.slug}
            href={article.href}
            className="group flex flex-col justify-between rounded-3xl border border-[#DFD5C5] bg-[#FBF9F4] p-8 transition-colors hover:border-[#A64B17] hover:bg-white"
          >
            <div>
              <span className="font-mono text-xs font-medium text-[#A64B17]">
                {article.label}
              </span>
              <h2 className="mt-3 font-editorial text-3xl font-medium text-[#17120E] group-hover:text-[#A64B17]">
                {article.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A423A]">
                {article.openingStatement}
              </p>
              <p className="mt-4 font-mono text-xs text-[#786F65]">
                {article.readingNote}
              </p>
            </div>

            <div className="mt-8 flex items-center gap-2 border-t border-[#EAE1D2] pt-5 text-sm font-medium text-[#17120E]">
              <span>Read article</span>
              <ArrowRight
                className="h-4 w-4 text-[#A64B17] transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
