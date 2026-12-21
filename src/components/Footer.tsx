import React from "react";
import Link from "next/link";
import { FOOTER_NAV, SITE_CONFIG } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="border-t border-[#E5DDD0] bg-[#F5EFE4]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand & Positioning */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="font-editorial text-2xl font-medium tracking-tight text-[#17120E]"
            >
              {SITE_CONFIG.name}
            </Link>
            <p className="mt-3 max-w-md font-editorial text-lg leading-snug text-[#17120E]">
              {SITE_CONFIG.headline}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#5E564D]">
              Security posture, access, cloud settings, privacy processes,
              backup readiness, and remediation planning.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-[#786F65]">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#3F3831] transition-colors hover:text-[#A64B17]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Address */}
          <div className="lg:col-span-4">
            <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-[#786F65]">
              Entity &amp; Registered Address
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#3F3831]">
              {SITE_CONFIG.legalEntity}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#5E564D]">
              The company address below is a registered address. It is not
              described as a visitor office.
            </p>
            <address className="mt-2.5 not-italic text-sm leading-relaxed text-[#17120E]">
              {SITE_CONFIG.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#E0D6C6] pt-6 text-xs text-[#5E564D] sm:flex-row sm:items-center">
          <p>
            Unauthorized testing is not offered. Reviews are not a certificate
            or a legal opinion.
          </p>
          <a
            href="#top"
            className="font-medium text-[#17120E] transition-colors hover:text-[#A64B17]"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
