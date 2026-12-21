"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { SERVICES } from "@/data/services";

export function Header() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5DDD0] bg-[#FAF6EE]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Wordmark */}
        <Link
          href="/"
          className="font-editorial text-2xl font-medium tracking-tight text-[#17120E] transition-colors hover:text-[#A64B17]"
        >
          Ashlar
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {/* Services Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                isActive("/services")
                  ? "bg-[#EFE7DA] text-[#17120E]"
                  : "text-[#3F3831] hover:bg-[#F2ECE0] hover:text-[#17120E]"
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {servicesOpen && (
              <div
                role="menu"
                aria-label="Ashlar services"
                className="absolute left-0 top-full mt-2 w-[26rem] rounded-2xl border border-[#DFD5C5] bg-[#FBF9F4] p-3 shadow-lg shadow-[#17120E]/5"
              >
                <Link
                  href="/services/"
                  role="menuitem"
                  className="mb-2 flex items-center justify-between rounded-xl border border-[#EAE1D2] bg-[#FAF6EE] px-3.5 py-2.5 text-sm font-medium text-[#17120E] transition-colors hover:border-[#C9BBA4]"
                >
                  <span>Services overview</span>
                  <span className="font-mono text-xs text-[#786F65]">
                    All 6
                  </span>
                </Link>
                <div className="space-y-1">
                  {SERVICES.map((service) => (
                    <Link
                      key={service.slug}
                      href={service.href}
                      role="menuitem"
                      className="group flex items-start gap-3 rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[#F2ECE0]"
                    >
                      <span className="mt-0.5 font-mono text-xs text-[#A64B17]">
                        {service.number}
                      </span>
                      <div>
                        <div className="text-sm font-medium text-[#17120E] group-hover:text-[#A64B17]">
                          {service.title}
                        </div>
                        <p className="mt-0.5 line-clamp-1 text-xs text-[#5E564D]">
                          {service.summary}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/industries/"
            className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
              isActive("/industries")
                ? "bg-[#EFE7DA] text-[#17120E]"
                : "text-[#3F3831] hover:bg-[#F2ECE0] hover:text-[#17120E]"
            }`}
          >
            Industries
          </Link>
          <Link
            href="/approach/"
            className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
              isActive("/approach")
                ? "bg-[#EFE7DA] text-[#17120E]"
                : "text-[#3F3831] hover:bg-[#F2ECE0] hover:text-[#17120E]"
            }`}
          >
            Our approach
          </Link>
          <Link
            href="/work/"
            className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
              isActive("/work")
                ? "bg-[#EFE7DA] text-[#17120E]"
                : "text-[#3F3831] hover:bg-[#F2ECE0] hover:text-[#17120E]"
            }`}
          >
            Work
          </Link>
          <Link
            href="/insights/"
            className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
              isActive("/insights")
                ? "bg-[#EFE7DA] text-[#17120E]"
                : "text-[#3F3831] hover:bg-[#F2ECE0] hover:text-[#17120E]"
            }`}
          >
            Insights
          </Link>
          <Link
            href="/about/"
            className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
              isActive("/about")
                ? "bg-[#EFE7DA] text-[#17120E]"
                : "text-[#3F3831] hover:bg-[#F2ECE0] hover:text-[#17120E]"
            }`}
          >
            About
          </Link>
          <Link
            href="/faqs/"
            className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
              isActive("/faqs")
                ? "bg-[#EFE7DA] text-[#17120E]"
                : "text-[#3F3831] hover:bg-[#F2ECE0] hover:text-[#17120E]"
            }`}
          >
            FAQs
          </Link>
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            href="/work/"
            className="rounded-full border border-[#DDD4C5] bg-[#FBF9F4] px-4 py-2 text-sm font-medium text-[#17120E] transition-colors hover:border-[#C5B9A5] hover:bg-[#F4EFE5]"
          >
            See an illustrative scenario
          </Link>
          <Link
            href="/contact/"
            className="rounded-full bg-[#A64B17] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#8D3E12]"
          >
            Discuss a security review
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex items-center justify-center rounded-full border border-[#DDD4C5] bg-[#FBF9F4] p-2 text-[#17120E] lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#E5DDD0] bg-[#FAF6EE] px-4 pb-6 pt-4 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="space-y-1">
            <Link
              href="/"
              className="block rounded-xl px-3 py-2.5 text-base font-medium text-[#17120E] hover:bg-[#EFE7DA]"
            >
              Home
            </Link>
            <div className="rounded-xl border border-[#E5DDD0] bg-[#FBF9F4] p-2">
              <Link
                href="/services/"
                className="block rounded-lg px-2.5 py-2 text-sm font-semibold text-[#17120E] hover:bg-[#F2ECE0]"
              >
                Services overview
              </Link>
              <div className="mt-1 space-y-0.5 pl-2">
                {SERVICES.map((s) => (
                  <Link
                    key={s.slug}
                    href={s.href}
                    className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm text-[#4A423A] hover:bg-[#F2ECE0]"
                  >
                    <span className="font-mono text-xs text-[#A64B17]">
                      {s.number}
                    </span>
                    <span>{s.title}</span>
                  </Link>
                ))}
              </div>
            </div>
            <Link
              href="/industries/"
              className="block rounded-xl px-3 py-2.5 text-base font-medium text-[#17120E] hover:bg-[#EFE7DA]"
            >
              Industries and use cases
            </Link>
            <Link
              href="/approach/"
              className="block rounded-xl px-3 py-2.5 text-base font-medium text-[#17120E] hover:bg-[#EFE7DA]"
            >
              Our approach
            </Link>
            <Link
              href="/work/"
              className="block rounded-xl px-3 py-2.5 text-base font-medium text-[#17120E] hover:bg-[#EFE7DA]"
            >
              Work
            </Link>
            <Link
              href="/insights/"
              className="block rounded-xl px-3 py-2.5 text-base font-medium text-[#17120E] hover:bg-[#EFE7DA]"
            >
              Insights
            </Link>
            <Link
              href="/about/"
              className="block rounded-xl px-3 py-2.5 text-base font-medium text-[#17120E] hover:bg-[#EFE7DA]"
            >
              About
            </Link>
            <Link
              href="/faqs/"
              className="block rounded-xl px-3 py-2.5 text-base font-medium text-[#17120E] hover:bg-[#EFE7DA]"
            >
              FAQs
            </Link>
            <Link
              href="/contact/"
              className="block rounded-xl px-3 py-2.5 text-base font-medium text-[#17120E] hover:bg-[#EFE7DA]"
            >
              Contact
            </Link>
          </nav>

          <div className="mt-5 flex flex-col gap-2.5">
            <Link
              href="/contact/"
              className="w-full rounded-full bg-[#A64B17] px-5 py-3 text-center text-sm font-medium text-white"
            >
              Discuss a security review
            </Link>
            <Link
              href="/work/"
              className="w-full rounded-full border border-[#DDD4C5] bg-[#FBF9F4] px-5 py-3 text-center text-sm font-medium text-[#17120E]"
            >
              See an illustrative scenario
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
