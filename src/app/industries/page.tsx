import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Industries and use cases",
  description:
    "Situations the Ashlar offer is designed for: small software companies, businesses with customer accounts, cloud-hosted operations, and privacy explanations.",
};

const USE_CASES = [
  {
    index: "01",
    title: "Small software companies",
    description:
      "A first written account of security and privacy risk for a team that has outgrown informal habits.",
    typicalFocus: [
      "Security posture review",
      "Identity and access review",
      "Prioritized remediation roadmap",
    ],
    recommendedHref: "/services/security-posture-review/",
  },
  {
    index: "02",
    title: "Businesses with customer accounts",
    description:
      "Access and privacy questions where staff and customers both depend on the same product.",
    typicalFocus: [
      "Staff, administrator, and customer access boundaries",
      "Joiner and leaver ownership",
      "Privacy-process map for customer data",
    ],
    recommendedHref: "/services/identity-access-review/",
  },
  {
    index: "03",
    title: "Cloud-hosted operations",
    description:
      "Reviews of accounts the company can export or display, with owners named for follow-up.",
    typicalFocus: [
      "In-scope cloud account inventory",
      "Intentional vs unclear exposure notes",
      "Backup and restore readiness questions",
    ],
    recommendedHref: "/services/cloud-security-review/",
  },
  {
    index: "04",
    title: "Companies explaining privacy to partners",
    description:
      "A process map and a question list for the company's own counsel. The map is not a legal opinion.",
    typicalFocus: [
      "Collection, use, retention, and deletion account",
      "Vendor and tool inventory from your records",
      "Structured question list for your own counsel",
    ],
    recommendedHref: "/services/privacy-process-assessment/",
  },
];

export default function IndustriesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Breadcrumbs items={[{ label: "Industries and use cases" }]} />

      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-wider text-[#A64B17]">
          Situations
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-medium tracking-tight text-[#17120E] sm:text-5xl">
          Industries and use cases.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4A423A] sm:text-lg">
          These are situations the offer is designed for. They are not a claim
          that Ashlar has already completed a project in each one.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {USE_CASES.map((item) => (
          <div
            key={item.index}
            className="flex flex-col justify-between rounded-3xl border border-[#DFD5C5] bg-[#FBF9F4] p-7 sm:p-8"
          >
            <div>
              <span className="inline-flex h-8 items-center rounded-full bg-[#F4E7DF] px-3 font-mono text-xs font-medium text-[#A64B17]">
                {item.index}
              </span>
              <h2 className="mt-4 font-editorial text-2xl font-medium text-[#17120E]">
                {item.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4A423A]">
                {item.description}
              </p>

              <div className="mt-6 border-t border-[#EAE1D2] pt-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#786F65]">
                  Typical questions addressed
                </p>
                <ul className="mt-3 space-y-2">
                  {item.typicalFocus.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2.5 text-sm text-[#3F3831]"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#A64B17]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-7 pt-2">
              <Link
                href={item.recommendedHref}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#17120E] transition-colors hover:text-[#A64B17]"
              >
                <span>Inspect related service</span>
                <ArrowRight className="h-4 w-4 text-[#A64B17]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
