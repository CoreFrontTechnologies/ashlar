import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { INSIGHTS, getInsightBySlug } from "@/data/insights";

export function generateStaticParams() {
  return INSIGHTS.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) {
    return { title: "Article not found" };
  }
  return {
    title: article.title,
    description: article.openingStatement,
  };
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) {
    notFound();
  }

  const related = getInsightBySlug(article.relatedSlug);

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Insights", href: "/insights/" },
          { label: article.title },
        ]}
      />

      <header className="border-b border-[#E5DDD0] pb-8">
        <span className="font-mono text-xs font-medium text-[#A64B17]">
          {article.label}
        </span>
        <h1 className="mt-3 font-editorial text-4xl font-medium leading-tight tracking-tight text-[#17120E] sm:text-5xl">
          {article.title}
        </h1>
        <p className="mt-5 font-editorial text-xl leading-relaxed text-[#3F3831]">
          {article.openingStatement}
        </p>
        <p className="mt-4 font-mono text-xs text-[#786F65]">
          {article.readingNote}
        </p>
      </header>

      <div className="mt-10 space-y-10">
        {article.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-editorial text-2xl font-medium text-[#17120E]">
              {section.heading}
            </h2>
            <div className="mt-3 space-y-4 text-base leading-relaxed text-[#3F3831]">
              {section.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      {related && (
        <aside className="mt-14 rounded-3xl border border-[#DFD5C5] bg-[#FBF9F4] p-7">
          <p className="font-mono text-xs uppercase tracking-wider text-[#786F65]">
            Related note
          </p>
          <Link
            href={related.href}
            className="group mt-2 flex items-center justify-between gap-4"
          >
            <div>
              <h3 className="font-editorial text-2xl font-medium text-[#17120E] group-hover:text-[#A64B17]">
                {related.title}
              </h3>
              <p className="mt-1 text-sm text-[#4A423A]">
                {related.openingStatement}
              </p>
            </div>
            <ArrowRight
              className="h-5 w-5 shrink-0 text-[#A64B17]"
              aria-hidden="true"
            />
          </Link>
        </aside>
      )}

      <div className="mt-10 rounded-3xl border border-[#2C231C] bg-[#17120E] p-8 text-[#FAF6EE]">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-editorial text-2xl font-medium">
              Discuss a security review
            </h2>
            <p className="mt-1 text-sm text-[#C9BFAF]">
              Tell us which systems you want reviewed and which decision the
              review should support.
            </p>
          </div>
          <Link
            href="/contact/"
            className="shrink-0 rounded-full bg-[#A64B17] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#8D3E12]"
          >
            Discuss a security review
          </Link>
        </div>
      </div>
    </article>
  );
}
