import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy and legal notice",
  description:
    "Describes the Ashlar website as built today: static files, no account, no payment, no analytics or advertising tag, and no transmitted form data.",
};

export default function PrivacyLegalPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Breadcrumbs items={[{ label: "Privacy and legal notice" }]} />

      <div className="border-b border-[#E5DDD0] pb-8">
        <p className="font-mono text-xs uppercase tracking-wider text-[#A64B17]">
          Site notice
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-medium tracking-tight text-[#17120E] sm:text-5xl">
          Privacy and legal notice.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#3F3831]">
          This page describes the Ashlar website as it is built today. It is
          not a complete privacy policy or a set of commercial terms, and it
          should be reviewed by counsel before the site is treated as the
          company&apos;s legal notice.
        </p>
      </div>

      <div className="mt-10 space-y-8">
        <section className="rounded-2xl border border-[#DFD5C5] bg-[#FBF9F4] p-7">
          <h2 className="font-editorial text-2xl font-medium text-[#17120E]">
            What this website does
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#3F3831] sm:text-base">
            The pages are static files. There is no account, no payment, and no
            analytics or advertising tag in this build. The contact form does
            not transmit what you type. It checks the fields in your browser and
            then tells you that nothing was sent.
          </p>
        </section>

        <section className="rounded-2xl border border-[#DFD5C5] bg-[#FBF9F4] p-7">
          <h2 className="font-editorial text-2xl font-medium text-[#17120E]">
            What is not published here
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#3F3831] sm:text-base">
            Refund rules, fees, response-time promises, and contract terms are
            not stated on this website. Any engagement would need its own
            written agreement.
          </p>
        </section>

        <section className="rounded-2xl border border-[#2C231C] bg-[#17120E] p-7 text-[#FAF6EE]">
          <h2 className="font-editorial text-2xl font-medium text-[#FAF6EE]">
            Legal operator &amp; address
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#E7DFD5]">
            {SITE_CONFIG.legalEntity}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#C9BFAF]">
            8 The Green, STE A, Dover, DE 19901, United States. This is the
            company address supplied for the site, not a visitor office.
          </p>
        </section>
      </div>
    </div>
  );
}
