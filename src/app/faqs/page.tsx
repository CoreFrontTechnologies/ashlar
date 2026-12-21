import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FAQS } from "@/data/faqs";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Questions and answers about Ashlar's security and privacy readiness reviews, boundaries, legal entity, and how to start.",
};

export default function FaqsPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Breadcrumbs items={[{ label: "FAQs" }]} />

      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-wider text-[#A64B17]">
          Questions
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-medium tracking-tight text-[#17120E] sm:text-5xl">
          Frequently asked questions.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4A423A]">
          Clear answers on what Ashlar reviews, what it does not offer, and how
          the site operates.
        </p>
      </div>

      <div className="mt-10">
        <FaqAccordion items={FAQS} />
      </div>

      <div className="mt-12 rounded-3xl border border-[#DFD5C5] bg-[#FBF9F4] p-7 sm:p-8">
        <h2 className="font-editorial text-2xl font-medium text-[#17120E]">
          Have a specific review scope in mind?
        </h2>
        <p className="mt-2 text-sm text-[#4A423A]">
          Use the contact page to check your draft note before an inbox is
          connected, or open a local draft in your email client.
        </p>
        <div className="mt-5">
          <Link
            href="/contact/"
            className="inline-flex rounded-full bg-[#A64B17] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#8D3E12]"
          >
            Discuss a security review
          </Link>
        </div>
      </div>
    </div>
  );
}
