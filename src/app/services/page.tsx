import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SERVICES } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Each service names who it is for, what is included, what is not, and how progress is judged. Nothing here promises a predetermined result.",
};

export default function ServicesOverviewPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Breadcrumbs items={[{ label: "Services" }]} />

      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-wider text-[#A64B17]">
          Services overview
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-medium tracking-tight text-[#17120E] sm:text-5xl">
          Services
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4A423A] sm:text-lg">
          Each service below names who it is for, what is included, what is not,
          and how progress is judged. Nothing here promises a predetermined
          result.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service) => (
          <div
            key={service.slug}
            className="flex flex-col justify-between rounded-3xl border border-[#DFD5C5] bg-[#FBF9F4] p-7"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex h-8 items-center rounded-full bg-[#F4E7DF] px-3 font-mono text-xs font-medium text-[#A64B17]">
                  {service.number}
                </span>
                <span className="font-mono text-xs text-[#786F65]">
                  No unauthorized testing
                </span>
              </div>
              <h2 className="mt-5 font-editorial text-2xl font-medium text-[#17120E]">
                {service.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4A423A]">
                {service.summary}
              </p>

              <div className="mt-5 border-t border-[#EAE1D2] pt-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#786F65]">
                  Who it is for
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5E564D]">
                  {service.whoItIsFor}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-2">
              <Link
                href={service.href}
                className="inline-flex w-full items-center justify-between rounded-full border border-[#DDD4C5] bg-white px-5 py-2.5 text-sm font-medium text-[#17120E] transition-colors hover:border-[#A64B17] hover:text-[#A64B17]"
              >
                <span>Read service scope</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 rounded-3xl border border-[#2C231C] bg-[#17120E] p-8 text-[#FAF6EE] sm:p-10">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="font-editorial text-2xl font-medium sm:text-3xl">
              Not sure which review fits first?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#C9BFAF]">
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
    </div>
  );
}
