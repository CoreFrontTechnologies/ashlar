import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Minus } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { SITE_CONFIG } from "@/lib/site-config";

export function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service not found" };
  }
  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const relatedServices = SERVICES.filter((s) =>
    service.relatedSlugs.includes(s.slug)
  );

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    provider: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <Breadcrumbs
        items={[
          { label: "Services", href: "/services/" },
          { label: service.title },
        ]}
      />

      {/* Header */}
      <div className="max-w-3xl">
        <span className="inline-flex items-center rounded-full bg-[#F4E7DF] px-3 py-1 font-mono text-xs font-medium text-[#A64B17]">
          Service {service.number}
        </span>
        <h1 className="mt-4 font-editorial text-4xl font-medium tracking-tight text-[#17120E] sm:text-5xl">
          {service.title}.
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-[#4A423A]">
          {service.summary}
        </p>
      </div>

      {/* Who it is for + Job to be done */}
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[#DFD5C5] bg-[#FBF9F4] p-7">
          <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-[#A64B17]">
            Who it is for
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#17120E]">
            {service.whoItIsFor}
          </p>
        </div>

        <div className="rounded-2xl border border-[#DFD5C5] bg-[#FBF9F4] p-7">
          <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-[#A64B17]">
            The job to be done
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#17120E]">
            {service.jobToBeDone}
          </p>
        </div>
      </div>

      {/* Included vs Not Included */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-[#DFD5C5] bg-white p-7 sm:p-8">
          <h2 className="font-editorial text-2xl font-medium text-[#17120E]">
            Included
          </h2>
          <ul className="mt-5 space-y-3">
            {service.included.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#3F3831]">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#A64B17]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-[#2C231C] bg-[#17120E] p-7 text-[#FAF6EE] sm:p-8">
          <h2 className="font-editorial text-2xl font-medium text-[#FAF6EE]">
            Not included
          </h2>
          <ul className="mt-5 space-y-3">
            {service.notIncluded.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#E7DFD5]">
                <Minus
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A286]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Deliverables + Client Supplies */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#DFD5C5] bg-[#FBF9F4] p-7">
          <h2 className="font-editorial text-2xl font-medium text-[#17120E]">
            Deliverables
          </h2>
          <ul className="mt-4 space-y-2.5">
            {service.deliverables.map((item, idx) => (
              <li key={item} className="flex items-center gap-3 text-sm text-[#3F3831]">
                <span className="font-mono text-xs text-[#A64B17]">
                  0{idx + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[#DFD5C5] bg-[#FBF9F4] p-7">
          <h2 className="font-editorial text-2xl font-medium text-[#17120E]">
            What the client needs to supply
          </h2>
          <ul className="mt-4 space-y-2.5">
            {service.clientSupplies.map((item, idx) => (
              <li key={item} className="flex items-center gap-3 text-sm text-[#3F3831]">
                <span className="font-mono text-xs text-[#786F65]">
                  0{idx + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* How the work is carried out */}
      <div className="mt-8 rounded-3xl border border-[#DFD5C5] bg-white p-7 sm:p-8">
        <h2 className="font-editorial text-2xl font-medium text-[#17120E]">
          How the work is carried out
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {service.howCarriedOut.map((step, idx) => (
            <div
              key={step}
              className="rounded-2xl border border-[#EAE1D2] bg-[#FAF6EE] p-5"
            >
              <span className="font-mono text-xs font-medium text-[#A64B17]">
                Step 0{idx + 1}
              </span>
              <p className="mt-2 text-sm leading-relaxed text-[#17120E]">
                {step}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* How progress is measured */}
      <div className="mt-8 rounded-2xl border border-[#DFD5C5] bg-[#FBF9F4] p-7">
        <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-[#A64B17]">
          How progress is measured
        </h2>
        <p className="mt-3 text-base leading-relaxed text-[#17120E]">
          {service.howMeasured}
        </p>
      </div>

      {/* Service FAQs */}
      <div className="mt-12">
        <h2 className="font-editorial text-2xl font-medium text-[#17120E] sm:text-3xl">
          Relevant questions
        </h2>
        <div className="mt-5">
          <FaqAccordion
            items={service.faqs.map((f, i) => ({
              id: `${service.slug}-faq-${i}`,
              question: f.question,
              answer: f.answer,
            }))}
          />
        </div>
      </div>

      {/* Related Services */}
      <div className="mt-12">
        <h2 className="font-editorial text-2xl font-medium text-[#17120E]">
          Related services
        </h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {relatedServices.map((rel) => (
            <Link
              key={rel.slug}
              href={rel.href}
              className="group flex items-center justify-between rounded-2xl border border-[#DFD5C5] bg-[#FBF9F4] p-6 transition-colors hover:border-[#A64B17]"
            >
              <div>
                <span className="font-mono text-xs text-[#A64B17]">
                  {rel.number}
                </span>
                <h3 className="mt-1 font-editorial text-xl font-medium text-[#17120E] group-hover:text-[#A64B17]">
                  {rel.title}
                </h3>
                <p className="mt-1 text-xs text-[#5E564D]">{rel.summary}</p>
              </div>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-[#A64B17]"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-14 rounded-3xl border border-[#2C231C] bg-[#17120E] p-8 text-[#FAF6EE] sm:p-10">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="font-editorial text-2xl font-medium sm:text-3xl">
              Discuss a {service.title.toLowerCase()}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#C9BFAF]">
              Tell us which systems you want reviewed and which decision the
              review should support. Unauthorized testing is not offered.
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
    </div>
  );
}
