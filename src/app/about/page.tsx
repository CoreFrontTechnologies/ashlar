import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About",
  description:
    "Ashlar helps companies understand security and privacy risk. A brand of Nxtfluencez LLC, registered in Delaware, United States.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Breadcrumbs items={[{ label: "About" }]} />

      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-wider text-[#A64B17]">
          Practice &amp; boundaries
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-medium tracking-tight text-[#17120E] sm:text-5xl">
          About Ashlar.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-[#3F3831]">
          Ashlar helps companies understand security and privacy risk. The work
          is a security posture review, an identity and access review, a cloud
          security review, a privacy-process assessment, backup and
          incident-readiness planning, and remediation roadmaps with control
          mapping.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-[#DFD5C5] bg-[#FBF9F4] p-7">
          <h2 className="font-editorial text-2xl font-medium text-[#17120E]">
            Scope and disclosures
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4A423A]">
            Unauthorized testing is not offered. Ashlar does not provide legal
            opinions, compliance guarantees, or certifications, and it does not
            publish a headcount, a client roster, or testimonials.
          </p>
        </div>

        <div className="rounded-3xl border border-[#DFD5C5] bg-[#FBF9F4] p-7">
          <h2 className="font-editorial text-2xl font-medium text-[#17120E]">
            Domain &amp; illustrative work
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4A423A]">
            A public domain for Ashlar has not been confirmed. The sample on
            the work page is a fictional exercise with counts that add up in the
            calculation. It is not a penetration-test certificate, legal
            opinion, compliance audit, or proof of certification.
          </p>
        </div>
      </div>

      {/* Legal Entity & Address */}
      <div className="mt-8 rounded-3xl border border-[#2C231C] bg-[#17120E] p-8 text-[#FAF6EE]">
        <p className="font-mono text-xs uppercase tracking-wider text-[#C9A286]">
          Legal entity &amp; registered address
        </p>
        <p className="mt-3 text-base leading-relaxed text-[#EFE8DE]">
          {SITE_CONFIG.legalEntity}
        </p>

        <div className="mt-6 grid gap-6 border-t border-[#2E251E] pt-6 sm:grid-cols-2">
          <div>
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#A89B8C]">
              Company address
            </h2>
            <address className="mt-2 not-italic text-sm leading-relaxed text-[#FAF6EE]">
              {SITE_CONFIG.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>
          <div>
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#A89B8C]">
              Address note
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#C9BFAF]">
              {SITE_CONFIG.addressNote}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/services/"
          className="rounded-full border border-[#DDD4C5] bg-[#FBF9F4] px-6 py-3 text-sm font-medium text-[#17120E] transition-colors hover:border-[#A64B17]"
        >
          Explore services
        </Link>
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
