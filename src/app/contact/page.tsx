import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell us which systems you want reviewed and which decision the review should support. Do not send passwords, secrets, or customer data.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Breadcrumbs items={[{ label: "Contact" }]} />

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-wider text-[#A64B17]">
            Start a conversation
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-medium tracking-tight text-[#17120E] sm:text-5xl">
            Discuss a security review.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#4A423A]">
            Tell us which systems you want reviewed and which decision the
            review should support.
          </p>

          <div className="mt-8 space-y-4 rounded-2xl border border-[#DFD5C5] bg-[#FBF9F4] p-6 text-sm text-[#4A423A]">
            <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-[#17120E]">
              Helpful context to include
            </h2>
            <ul className="space-y-2 text-xs leading-relaxed">
              <li>• Which systems you want reviewed.</li>
              <li>• Which decision the review should support.</li>
              <li>
                • Whether the main concern involves access, cloud settings,
                privacy, backups, or general security posture.
              </li>
              <li>
                • What documents or exports you already have available.
              </li>
              <li>• Whether you have a specific review scope in mind.</li>
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
