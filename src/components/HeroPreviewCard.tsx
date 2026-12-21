"use client";

import React, { useState } from "react";
import Link from "next/link";

type TabKey = "memo" | "access" | "counts";
type FilterKey = "all" | "scored" | "unscored";

export function HeroPreviewCard() {
  const [activeTab, setActiveTab] = useState<TabKey>("memo");
  const [filter, setFilter] = useState<FilterKey>("all");

  return (
    <div className="rounded-[24px] border border-[#2C231C] bg-[#17120E] p-5 text-[#F6F0E6] shadow-2xl shadow-[#17120E]/15 sm:p-6">
      {/* Top label */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#C9A286]">
            Illustrative scenario
          </p>
          <p className="mt-1 text-xs text-[#B8ADA0]">
            Fictional 20-item exercise. Not a client report or certificate.
          </p>
        </div>
        <span className="rounded-full border border-[#3A3027] bg-[#221B16] px-2.5 py-1 font-mono text-[11px] text-[#D8CFC4]">
          20 items
        </span>
      </div>

      {/* Top pill tabs (matching Mailwright screenshot) */}
      <div
        role="tablist"
        aria-label="Illustrative review views"
        className="mt-4 flex flex-wrap gap-2"
      >
        {(
          [
            { key: "memo", label: "Posture memo" },
            { key: "access", label: "Access & cloud" },
            { key: "counts", label: "Count & roadmap" },
          ] as const
        ).map((tab) => {
          const selected = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveTab(tab.key)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                selected
                  ? "bg-[#FAF6EE] text-[#17120E]"
                  : "border border-[#3A3027] bg-transparent text-[#D8CFC4] hover:border-[#5C4E41] hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Secondary status pills */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        <span className="rounded-full border border-[#342B23] bg-[#201A15] px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-[#A89B8C]">
          SCOPE BOUNDED
        </span>
        <span className="rounded-full border border-[#342B23] bg-[#201A15] px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-[#A89B8C]">
          EVIDENCE ATTACHED
        </span>
        <span className="rounded-full bg-[#FAF6EE] px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider text-[#17120E]">
          14 + 6 = 20
        </span>
      </div>

      {/* Inner dark card */}
      <div className="mt-4 rounded-2xl border border-[#332A22] bg-[#221B16] p-4 sm:p-5">
        {activeTab === "memo" && (
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-[#F6F0E6]">
                  Example small SaaS company — Written review
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-[#C9A286]">
                  Source: Provided exports &amp; team walkthroughs
                </p>
              </div>
            </div>

            <div className="mt-3 border-t border-[#332A22] pt-3">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#A89B8C]">
                Summary of account
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#E7DFD5]">
                The fictional company could not list who had access to important
                systems, which backups had been tried, or which notes should be
                discussed first.
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#B8ADA0]">
                All 20 items remain in the total: 14 carry a fictional severity
                note and 6 are recorded as observations without a severity.
              </p>
            </div>
          </div>
        )}

        {activeTab === "access" && (
          <div>
            <p className="text-sm font-medium text-[#F6F0E6]">
              Scoped systems &amp; open ownership questions
            </p>
            <p className="mt-0.5 font-mono text-[11px] text-[#C9A286]">
              Read-only exports · No live system changes
            </p>
            <ul className="mt-3 space-y-2 border-t border-[#332A22] pt-3 text-xs text-[#E7DFD5]">
              <li className="flex items-center justify-between gap-2 rounded-lg bg-[#1A1511] px-3 py-2">
                <span>Identity &amp; administrator paths</span>
                <span className="font-mono text-[#D8CFC4]">Owner needed</span>
              </li>
              <li className="flex items-center justify-between gap-2 rounded-lg bg-[#1A1511] px-3 py-2">
                <span>Cloud account exposure notes</span>
                <span className="font-mono text-[#D8CFC4]">Intentional vs unclear</span>
              </li>
              <li className="flex items-center justify-between gap-2 rounded-lg bg-[#1A1511] px-3 py-2">
                <span>Backup restore history</span>
                <span className="font-mono text-[#D8CFC4]">Untested in account</span>
              </li>
            </ul>
          </div>
        )}

        {activeTab === "counts" && (
          <div>
            <p className="text-sm font-medium text-[#F6F0E6]">
              Arithmetic reconciliation (20-item exercise)
            </p>
            <p className="mt-0.5 font-mono text-[11px] text-[#C9A286]">
              Not a score, audit, or compliance certificate
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2 border-t border-[#332A22] pt-3 font-mono text-xs">
              <div className="rounded-lg bg-[#1A1511] p-2.5">
                <div className="text-[#A89B8C]">High</div>
                <div className="mt-1 text-base font-semibold text-[#F6F0E6]">
                  2
                </div>
              </div>
              <div className="rounded-lg bg-[#1A1511] p-2.5">
                <div className="text-[#A89B8C]">Medium</div>
                <div className="mt-1 text-base font-semibold text-[#F6F0E6]">
                  5
                </div>
              </div>
              <div className="rounded-lg bg-[#1A1511] p-2.5">
                <div className="text-[#A89B8C]">Low</div>
                <div className="mt-1 text-base font-semibold text-[#F6F0E6]">
                  7
                </div>
              </div>
            </div>
            <div className="mt-2 flex items-center justify-between rounded-lg bg-[#1A1511] px-3 py-2 font-mono text-xs">
              <span className="text-[#B8ADA0]">Observations without severity</span>
              <span className="font-semibold text-[#F6F0E6]">6</span>
            </div>
          </div>
        )}
      </div>

      {/* Interactive count filter bar */}
      <div className="mt-4">
        <p className="text-xs font-medium text-[#D8CFC4]">
          Inspect the fictional count breakdown
        </p>
        <div className="mt-2 flex items-center justify-between gap-2 rounded-xl border border-[#332A22] bg-[#1C1612] px-3.5 py-2.5 text-xs">
          <span className="text-[#E7DFD5]">
            {filter === "all" && "20 items reviewed · 14 with severity + 6 without"}
            {filter === "scored" && "14 items with severity · 2 High + 5 Medium + 7 Low"}
            {filter === "unscored" && "6 observations without a severity · kept in total"}
          </span>
          <span className="font-mono text-[#C9A286]">
            {filter === "all" ? "20" : filter === "scored" ? "14" : "6"}
          </span>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { key: "all", label: "All 20" },
                { key: "scored", label: "Severity (14)" },
                { key: "unscored", label: "Unscored (6)" },
              ] as const
            ).map((btn) => (
              <button
                key={btn.key}
                type="button"
                onClick={() => setFilter(btn.key)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  filter === btn.key
                    ? "border border-[#C9A286] bg-[#2C221B] text-[#FAF6EE]"
                    : "border border-[#3A3027] text-[#B8ADA0] hover:text-[#FAF6EE]"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
          <Link
            href="/work/"
            className="rounded-full bg-[#A64B17] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#8D3E12]"
          >
            Read scenario
          </Link>
        </div>
      </div>
    </div>
  );
}
