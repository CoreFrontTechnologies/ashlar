import React from "react";
import Link from "next/link";
import { ArrowRight, AlertTriangle } from "lucide-react";
import { HeroPreviewCard } from "@/components/HeroPreviewCard";
import { ScatteredToOrderedDiagram } from "@/components/ScatteredToOrderedDiagram";
import { FourStageProcess } from "@/components/FourStageProcess";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SERVICES } from "@/data/services";
import { INSIGHTS } from "@/data/insights";
import { FAQS } from "@/data/faqs";

const AUDIENCE_CARDS = [
  {
    index: "01",
    title: "Founders who need a risk account",
    body: "You can name the product, and you still need a written picture of which systems matter and which questions are open.",
  },
  {
    index: "02",
    title: "Companies with customer accounts",
    body: "Staff, administrators, and customers all have some kind of access. The review asks who owns those paths.",
  },
  {
    index: "03",
    title: "Teams running cloud systems",
    body: "You can export or display the settings. The work is to make ownership and intended exposure readable.",
  },
  {
    index: "04",
    title: "Teams preparing a privacy explanation",
    body: "You want the collection, use, and deletion story in one place before you take questions to your own counsel.",
  },
];

const DELIVERABLES = [
  "Posture memo",
  "Access review notes",
  "Cloud review notes",
  "Privacy-process map",
  "Backup inventory",
  "Incident role sheet",
  "Severity notes where supported",
  "Observations without a severity",
  "Prioritized remediation roadmap",
  "Control map",
  "Open-decision log",
];

const INDUSTRIES = [
  {
    title: "Small software companies",
    body: "A first written account of security and privacy risk for a team that has outgrown informal habits.",
  },
  {
    title: "Businesses with customer accounts",
    body: "Access and privacy questions where staff and customers both depend on the same product.",
  },
  {
    title: "Cloud-hosted operations",
    body: "Reviews of accounts the company can export or display, with owners named for follow-up.",
  },
  {
    title: "Companies explaining privacy to partners",
    body: "A process map and a question list for the company's own counsel. The map is not a legal opinion.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Section 1 — Hero */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8 lg:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center rounded-full border border-[#DFD5C5] bg-[#FBF9F4] px-3.5 py-1 font-mono text-xs font-medium text-[#A64B17]">
              Security and privacy readiness
            </p>
            <h1 className="mt-5 font-editorial text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-[#17120E] sm:text-5xl lg:text-[3.35rem]">
              A written view of security and privacy risk your team can
              prioritize.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4A423A] sm:text-lg">
              Ashlar reviews posture, access, cloud settings you can show,
              privacy processes, backups, and the order of later work. The notes
              come from your documents and explanations. Unauthorized testing is
              not offered, and the notes are not a certificate or a legal
              opinion.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/contact/"
                className="rounded-full bg-[#A64B17] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#8D3E12]"
              >
                Discuss a security review
              </Link>
              <Link
                href="/work/"
                className="rounded-full border border-[#DDD4C5] bg-[#FBF9F4] px-6 py-3 text-sm font-medium text-[#17120E] transition-colors hover:border-[#C5B9A5] hover:bg-[#F3EDE2]"
              >
                See an illustrative scenario
              </Link>
            </div>

            <p className="mt-5 max-w-lg text-xs leading-relaxed text-[#6E6459]">
              Make the risk visible. Keep the evidence attached. Give the team
              an order for what comes next.
            </p>
          </div>

          <div className="lg:col-span-6">
            <HeroPreviewCard />
          </div>
        </div>
      </section>

      {/* Section 2 — The audience */}
      <section className="border-t border-[#E5DDD0] bg-[#FBF9F4]/80 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#A64B17]">
              Audience
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-medium tracking-tight text-[#17120E] sm:text-4xl">
              The buyers this work is built around.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {AUDIENCE_CARDS.map((card) => (
              <div
                key={card.index}
                className="rounded-2xl border border-[#E5DDD0] bg-[#FAF6EE] p-6"
              >
                <span className="font-mono text-xs text-[#A64B17]">
                  {card.index}
                </span>
                <h3 className="mt-3 font-editorial text-xl font-medium text-[#17120E]">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A423A]">
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 — Services */}
      <section className="border-t border-[#E5DDD0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-wider text-[#A64B17]">
                Services
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium tracking-tight text-[#17120E] sm:text-4xl">
                What the engagement can include.
              </h2>
            </div>
            <Link
              href="/services/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD4C5] bg-[#FBF9F4] px-4 py-2 text-sm font-medium text-[#17120E] transition-colors hover:border-[#A64B17] hover:text-[#A64B17]"
            >
              <span>View all services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={service.href}
                className="group flex flex-col justify-between rounded-2xl border border-[#E5DDD0] bg-[#FBF9F4] p-6 transition-all hover:border-[#A64B17]/60 hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-medium text-[#A64B17]">
                      {service.number}
                    </span>
                    <span className="font-mono text-[11px] text-[#786F65]">
                      Readiness review
                    </span>
                  </div>
                  <h3 className="mt-4 font-editorial text-2xl font-medium text-[#17120E] group-hover:text-[#A64B17]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A423A]">
                    {service.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#EAE1D2] pt-4 text-xs font-medium text-[#17120E]">
                  <span>Inspect scope &amp; deliverables</span>
                  <ArrowRight
                    className="h-4 w-4 text-[#A64B17] transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4 — The problem */}
      <section className="border-t border-[#E5DDD0] bg-[#FBF9F4]/80 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#A64B17]">
              The problem
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-medium tracking-tight text-[#17120E] sm:text-4xl">
              Risk is still a set of separate memories.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4A423A]">
              Access, cloud settings, privacy habits, and backups often sit with
              different people. Ashlar writes one account of what the company
              can show, and a roadmap that keeps every item in the count.
            </p>
          </div>

          <div className="mt-10">
            <ScatteredToOrderedDiagram />
          </div>
        </div>
      </section>

      {/* Section 5 — Our approach */}
      <section className="border-t border-[#E5DDD0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-wider text-[#A64B17]">
                Our approach
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium tracking-tight text-[#17120E] sm:text-4xl">
                Read what the company can show.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4A423A]">
                The review uses documents, exports, and explanations you
                provide. Unauthorized testing is not offered. Findings stay tied
                to that material, and items without a severity stay in the
                total.
              </p>
            </div>
            <Link
              href="/approach/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD4C5] bg-[#FBF9F4] px-4 py-2 text-sm font-medium text-[#17120E] transition-colors hover:border-[#A64B17] hover:text-[#A64B17]"
            >
              <span>Read our approach</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10">
            <FourStageProcess />
          </div>
        </div>
      </section>

      {/* Section 6 — Deliverables */}
      <section className="border-t border-[#E5DDD0] bg-[#17120E] py-16 text-[#FAF6EE] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-wider text-[#C9A286]">
                Possible deliverables
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium tracking-tight text-[#FAF6EE] sm:text-4xl">
                Notes, counts, and a roadmap.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#C9BFAF]">
                Expect a memo, a record of what was in scope, severity notes
                only where the material supports them, and a prioritized
                roadmap. The package is not a certificate.
              </p>
            </div>
            <div className="lg:col-span-7">
              <div className="grid gap-3 sm:grid-cols-2">
                {DELIVERABLES.map((item, idx) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-[#2E251E] bg-[#221B16] px-4 py-3 text-sm text-[#EFE8DE]"
                  >
                    <span className="font-mono text-xs text-[#C9A286]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7 — Industries and use cases */}
      <section className="border-t border-[#E5DDD0] bg-[#FBF9F4]/80 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-wider text-[#A64B17]">
                Industries &amp; use cases
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium tracking-tight text-[#17120E] sm:text-4xl">
                Where the work tends to fit.
              </h2>
            </div>
            <Link
              href="/industries/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD4C5] bg-white px-4 py-2 text-sm font-medium text-[#17120E] transition-colors hover:border-[#A64B17] hover:text-[#A64B17]"
            >
              <span>Explore use cases</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E5DDD0] bg-[#FAF6EE] p-6"
              >
                <h3 className="font-editorial text-xl font-medium text-[#17120E]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A423A]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8 — Work */}
      <section className="border-t border-[#E5DDD0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#DFD5C5] bg-[#FBF9F4] p-8 sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center rounded-full bg-[#F4E7DF] px-3 py-1 font-mono text-xs font-medium text-[#A64B17]">
                  Illustrative scenario
                </span>
                <h2 className="mt-4 font-editorial text-3xl font-medium tracking-tight text-[#17120E] sm:text-4xl">
                  Representative work, not a scoreboard.
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#4A423A]">
                  There are no published client counts, revenue figures, or
                  testimonials on this site. The work page shows one labelled
                  example of how a project could be structured. It is not a
                  completed Ashlar engagement.
                </p>
                <div className="mt-6">
                  <Link
                    href="/work/"
                    className="inline-flex items-center gap-2 rounded-full bg-[#A64B17] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#8D3E12]"
                  >
                    <span>Read the illustrative scenario</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-[#2C231C] bg-[#17120E] p-6 text-[#FAF6EE]">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#C9A286]">
                    Fictional 20-item exercise
                  </p>
                  <div className="mt-4 space-y-2.5 font-mono text-sm">
                    <div className="flex justify-between border-b border-[#2E251E] pb-2">
                      <span className="text-[#C9BFAF]">Items in exercise</span>
                      <span>20</span>
                    </div>
                    <div className="flex justify-between border-b border-[#2E251E] pb-2">
                      <span className="text-[#C9BFAF]">
                        With severity (2 + 5 + 7)
                      </span>
                      <span>14</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#C9BFAF]">
                        Without a severity
                      </span>
                      <span>6</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 9 — Insights */}
      <section className="border-t border-[#E5DDD0] bg-[#FBF9F4]/80 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-wider text-[#A64B17]">
                Insights
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium tracking-tight text-[#17120E] sm:text-4xl">
                Practical notes from the way we would run the work.
              </h2>
            </div>
            <Link
              href="/insights/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD4C5] bg-white px-4 py-2 text-sm font-medium text-[#17120E] transition-colors hover:border-[#A64B17] hover:text-[#A64B17]"
            >
              <span>All insights</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {INSIGHTS.map((article) => (
              <Link
                key={article.slug}
                href={article.href}
                className="group flex flex-col justify-between rounded-2xl border border-[#E5DDD0] bg-[#FAF6EE] p-7 transition-colors hover:border-[#A64B17]/60 hover:bg-white"
              >
                <div>
                  <span className="font-mono text-xs text-[#A64B17]">
                    {article.label}
                  </span>
                  <h3 className="mt-3 font-editorial text-2xl font-medium text-[#17120E] group-hover:text-[#A64B17]">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A423A]">
                    {article.openingStatement}
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-1.5 text-xs font-medium text-[#17120E]">
                  <span>Read note</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[#A64B17] transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 10 — FAQs */}
      <section className="border-t border-[#E5DDD0] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#A64B17]">
                FAQs
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium tracking-tight text-[#17120E] sm:text-4xl">
                Common questions and boundaries.
              </h2>
            </div>
            <Link
              href="/faqs/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD4C5] bg-[#FBF9F4] px-4 py-2 text-sm font-medium text-[#17120E] transition-colors hover:border-[#A64B17] hover:text-[#A64B17]"
            >
              <span>Full FAQ page</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8">
            <FaqAccordion items={FAQS.slice(0, 4)} />
          </div>
        </div>
      </section>

      {/* Section 11 — Final CTA */}
      <section className="border-t border-[#E5DDD0] bg-[#FBF9F4] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-editorial text-3xl font-medium tracking-tight text-[#17120E] sm:text-4xl">
            Discuss a security review.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-[#4A423A]">
            Tell us which systems you want reviewed and which decision the
            review should support.
          </p>

          <div className="mx-auto mt-6 flex max-w-xl items-start gap-2.5 rounded-2xl border border-[#E6C5B0] bg-[#FAF0E8] px-4 py-3 text-left text-xs text-[#6E2F0C]">
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-[#A64B17]"
              aria-hidden="true"
            />
            <span>
              Do not send passwords, secrets, or customer data through this
              form. It is not connected to an inbox yet.
            </span>
          </div>

          <div className="mt-7">
            <Link
              href="/contact/"
              className="inline-flex items-center gap-2 rounded-full bg-[#A64B17] px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#8D3E12]"
            >
              <span>Discuss a security review</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
