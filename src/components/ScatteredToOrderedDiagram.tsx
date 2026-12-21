import React from "react";
import { ArrowRight } from "lucide-react";

const SCATTERED_INPUTS = [
  "Access arrangements",
  "Cloud configuration",
  "Privacy processes",
  "Backup information",
  "Incident responsibilities",
  "Control documentation",
];

const ORGANIZED_OUTPUTS = [
  "Systems in scope",
  "Evidence available",
  "Observations",
  "Severity notes where supported",
  "Unanswered questions",
  "Ownership",
  "A prioritized roadmap",
];

export function ScatteredToOrderedDiagram() {
  return (
    <div className="rounded-3xl border border-[#DFD5C5] bg-[#FBF9F4] p-6 sm:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#EAE1D2] pb-4">
        <span className="font-mono text-xs uppercase tracking-wider text-[#A64B17]">
          Illustrative structure
        </span>
        <span className="text-xs text-[#5E564D]">
          Explanatory diagram — not a client assessment
        </span>
      </div>

      <div className="grid items-center gap-6 lg:grid-cols-11">
        {/* Left: Scattered */}
        <div className="lg:col-span-5">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#786F65]">
            Scattered across people &amp; tools
          </p>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
            {SCATTERED_INPUTS.map((item, index) => (
              <div
                key={item}
                className="flex items-center justify-between rounded-xl border border-[#E5DDD0] bg-[#FAF6EE] px-4 py-3 text-sm text-[#3F3831]"
              >
                <span>{item}</span>
                <span className="font-mono text-xs text-[#8C8175]">
                  0{index + 1}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Center Arrow */}
        <div className="flex flex-col items-center justify-center gap-2 py-2 lg:col-span-1">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#17120E] text-[#FAF6EE]">
            <ArrowRight className="h-4 w-4 rotate-90 lg:rotate-0" aria-hidden="true" />
          </div>
          <span className="text-center font-mono text-[10px] uppercase tracking-wider text-[#786F65]">
            Written review
          </span>
        </div>

        {/* Right: Organized */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-[#2C231C] bg-[#17120E] p-5 text-[#FAF6EE]">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#C9A286]">
              One written account
            </p>
            <ul className="mt-3 space-y-2">
              {ORGANIZED_OUTPUTS.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-center gap-3 rounded-lg border border-[#2E251E] bg-[#221B16] px-3.5 py-2.5 text-sm text-[#EFE8DE]"
                >
                  <span className="font-mono text-xs text-[#C9A286]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
