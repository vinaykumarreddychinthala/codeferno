import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Crosshair,
  Globe2,
  Lock,
  Scale,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { Tilt3DCard } from "./Tilt3DCard";

const Features = () => {
  const [vaultMode, setVaultMode] = useState<"codeferno" | "vendors">("codeferno");

  return (
    <section
      id="features"
      className="py-20 sm:py-28 bg-[#EFECE5] dark:bg-[#0D1017] border-t border-[#E4E0D8] dark:border-white/5 transition-colors duration-300"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl space-y-3">
            <span className="inline-block text-xs uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400 font-semibold">
              Why CodeFerno
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight leading-[1.15] text-[#111317] dark:text-white">
              Built on lead exclusivity,{" "}
              <span className="text-blue-600 dark:text-blue-400">not volume games.</span>
            </h2>
          </div>
          <p className="text-[#5A606D] dark:text-slate-400 max-w-md text-sm sm:text-base leading-relaxed">
            Most agencies flood your inbox with unvetted contacts. We operate as an extension of
            your revenue team with strict qualification guardrails.
          </p>
        </div>

        {/* Creative Interactive Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 perspective-1200">
          {/* 01 / EXCLUSIVITY — Wide Interactive Lead Vault Card */}
          <Tilt3DCard
            maxTilt={4}
            className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#131823] border border-[#E4E0D8] dark:border-white/10 p-6 sm:p-8 shadow-[0_8px_30px_rgba(17,19,23,0.04)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.35)] flex flex-col justify-between gap-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-blue-600/10 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                  <Lock className="h-4 w-4" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#5A606D] dark:text-slate-400">
                  01 · Exclusivity
                </span>
              </div>

              {/* Interactive Switch */}
              <div
                role="tablist"
                aria-label="Compare lead distribution"
                className="inline-flex rounded-xl bg-[#F6F4EF] dark:bg-white/5 p-1 border border-[#E4E0D8] dark:border-white/10"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={vaultMode === "codeferno"}
                  onClick={() => setVaultMode("codeferno")}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                    vaultMode === "codeferno"
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-[#5A606D] dark:text-slate-300 hover:text-[#111317] dark:hover:text-white"
                  }`}
                >
                  CodeFerno Vault
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={vaultMode === "vendors"}
                  onClick={() => setVaultMode("vendors")}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                    vaultMode === "vendors"
                      ? "bg-[#111317] text-white dark:bg-white dark:text-[#111317] shadow-sm"
                      : "text-[#5A606D] dark:text-slate-300 hover:text-[#111317] dark:hover:text-white"
                  }`}
                >
                  Typical Vendors
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#111317] dark:text-white">
                100% Exclusive Prospect Ownership
              </h3>
              <p className="text-sm leading-relaxed text-[#5A606D] dark:text-slate-400 max-w-xl">
                Every prospect we research, verify, and book is dedicated strictly to your pipeline.
                We never recycle lists or resell leads across competing accounts.
              </p>
            </div>

            {/* Interactive Visual Comparison Diagram */}
            <div className="rounded-2xl bg-[#F6F4EF] dark:bg-[#0D1017] border border-[#E4E0D8] dark:border-white/10 p-4 sm:p-5">
              {vaultMode === "codeferno" ? (
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <div className="rounded-xl bg-white dark:bg-[#131823] border border-[#E4E0D8] dark:border-white/10 px-4 py-3 flex-1">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5A606D] dark:text-slate-400">
                      Verified Decision-Maker
                    </p>
                    <p className="text-sm font-bold text-[#111317] dark:text-white mt-0.5">
                      1 Dedicated ICP Contact
                    </p>
                  </div>
                  <div className="flex items-center justify-center text-xs font-semibold text-blue-600 dark:text-blue-400 px-2">
                    <span className="hidden sm:inline">──▶</span>
                    <span className="sm:hidden">↓</span>
                  </div>
                  <div className="rounded-xl bg-blue-600 text-white px-4 py-3 flex-1 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-blue-100 font-semibold">
                        Destination
                      </p>
                      <p className="text-sm font-bold">Your Calendar Only</p>
                    </div>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white/20">
                      0% Shared
                    </span>
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-[#5A606D] dark:text-slate-400">
                    <span>1 Recycled Contact List</span>
                    <span className="font-semibold text-rose-600 dark:text-rose-400">
                      Sold to multiple competitors
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {["Competitor A", "Competitor B", "Competitor C", "Your Inbox"].map((slot) => (
                      <div
                        key={slot}
                        className="rounded-lg bg-white/70 dark:bg-white/5 border border-[#E4E0D8] dark:border-white/10 px-3 py-2 flex items-center gap-1.5 text-xs font-medium text-[#5A606D] dark:text-slate-300"
                      >
                        <X className="h-3.5 w-3.5 text-rose-500 shrink-0" />
                        <span className="truncate">{slot}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Tilt3DCard>

          {/* 02 / VERIFICATION — 2-Layer QA Inspection Card */}
          <Tilt3DCard
            maxTilt={5}
            className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#131823] border border-[#E4E0D8] dark:border-white/10 p-6 sm:p-8 shadow-[0_8px_30px_rgba(17,19,23,0.04)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.35)] flex flex-col justify-between gap-5"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-blue-600/10 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                  <Crosshair className="h-4 w-4" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#5A606D] dark:text-slate-400">
                  02 · Verification
                </span>
              </div>
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                2-Layer Audit
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-bold tracking-tight text-[#111317] dark:text-white">
                Software Sourcing + Human QA
              </h3>
              <p className="text-sm leading-relaxed text-[#5A606D] dark:text-slate-400">
                Our software finds the right contacts fast, and our team manually checks every
                person&apos;s role, interest, and budget before reaching out.
              </p>
            </div>

            {/* QA Check Visual */}
            <div className="space-y-2 rounded-2xl bg-[#F6F4EF] dark:bg-[#0D1017] border border-[#E4E0D8] dark:border-white/10 p-4">
              {[
                { label: "Software finds & checks email domains", badge: "Step 1" },
                { label: "Team verifies role & budget fit", badge: "Step 2" },
                { label: "Ready for outreach", badge: "Approved" },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-2 text-xs text-[#111317] dark:text-slate-200"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    <span className="truncate font-medium">{row.label}</span>
                  </span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white dark:bg-white/10 text-[#5A606D] dark:text-slate-300 border border-[#E4E0D8] dark:border-white/10 shrink-0">
                    {row.badge}
                  </span>
                </div>
              ))}
            </div>
          </Tilt3DCard>

          {/* 03 / TRANSPARENCY — Meeting Brief Snippet */}
          <Tilt3DCard
            maxTilt={5}
            className="lg:col-span-4 rounded-3xl bg-white dark:bg-[#131823] border border-[#E4E0D8] dark:border-white/10 p-6 sm:p-7 shadow-[0_8px_30px_rgba(17,19,23,0.04)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.35)] flex flex-col justify-between gap-5"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-xl bg-blue-600/10 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#5A606D] dark:text-slate-400">
                    03 · Clarity
                  </span>
                </div>
                <span className="text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                  Full Visibility
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#111317] dark:text-white">
                  Open Pipeline, Zero Guesswork
                </h3>
                <p className="text-sm leading-relaxed text-[#5A606D] dark:text-slate-400">
                  See who we target, what we send, and why each lead qualified before you ever hop
                  on the call.
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-[#F6F4EF] dark:bg-[#0D1017] border border-[#E4E0D8] dark:border-white/10 p-3.5 space-y-1.5 text-xs">
              <div className="flex justify-between text-[#5A606D] dark:text-slate-400">
                <span>Lead Notes</span>
                <span className="font-semibold text-[#111317] dark:text-white">
                  Shared Before Call
                </span>
              </div>
              <div className="flex justify-between text-[#5A606D] dark:text-slate-400">
                <span>Channels</span>
                <span className="font-semibold text-blue-600 dark:text-blue-400">
                  Emails / LinkedIn / Social Media
                </span>
              </div>
            </div>
          </Tilt3DCard>

          {/* 04 / FAIRNESS — Client-First Policy */}
          <Tilt3DCard
            maxTilt={5}
            className="lg:col-span-4 rounded-3xl bg-white dark:bg-[#131823] border border-[#E4E0D8] dark:border-white/10 p-6 sm:p-7 shadow-[0_8px_30px_rgba(17,19,23,0.04)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.35)] flex flex-col justify-between gap-5"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-xl bg-blue-600/10 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                    <Scale className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#5A606D] dark:text-slate-400">
                    04 · Fairness
                  </span>
                </div>
                <span className="text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                  Client-First
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#111317] dark:text-white">
                  Fair Qualification Standards
                </h3>
                <p className="text-sm leading-relaxed text-[#5A606D] dark:text-slate-400">
                  If you flag a meeting with valid reasons showing it missed agreed ICP criteria,
                  we review it fairly and don&apos;t count it against your quota.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-1.5 rounded-xl bg-[#F6F4EF] dark:bg-[#0D1017] border border-[#E4E0D8] dark:border-white/10 px-3.5 py-2.5 text-[11px] font-semibold text-[#111317] dark:text-slate-200">
              <span>Flag Miss</span>
              <span className="text-blue-600 dark:text-blue-400">→</span>
              <span>Joint Review</span>
              <span className="text-blue-600 dark:text-blue-400">→</span>
              <span className="text-emerald-600 dark:text-emerald-400">Not Counted</span>
            </div>
          </Tilt3DCard>

          {/* 05 / FOOTPRINT — 10 Countries */}
          <Tilt3DCard
            maxTilt={5}
            className="lg:col-span-4 rounded-3xl bg-white dark:bg-[#131823] border border-[#E4E0D8] dark:border-white/10 p-6 sm:p-7 shadow-[0_8px_30px_rgba(17,19,23,0.04)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.35)] flex flex-col justify-between gap-5"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-xl bg-blue-600/10 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                    <Globe2 className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#5A606D] dark:text-slate-400">
                    05 · Reach
                  </span>
                </div>
                <span className="text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                  11 Countries
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#111317] dark:text-white">
                  Cross-Border Reach
                </h3>
                <p className="text-sm leading-relaxed text-[#5A606D] dark:text-slate-400">
                  Active outbound campaigns booking decision-makers across North America, Europe,
                  and Asia-Pacific.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {["North America", "Europe", "Asia-Pacific"].map((reg) => (
                <span
                  key={reg}
                  className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-[#F6F4EF] dark:bg-[#0D1017] text-[#111317] dark:text-slate-200 border border-[#E4E0D8] dark:border-white/10"
                >
                  {reg}
                </span>
              ))}
            </div>
          </Tilt3DCard>

          {/* 06 / EXECUTION — Full-Width Card Matching Bento Cards */}
          <Tilt3DCard
            maxTilt={3}
            className="md:col-span-2 lg:col-span-12 rounded-3xl bg-white dark:bg-[#131823] border border-[#E4E0D8] dark:border-white/10 p-6 sm:p-8 shadow-[0_8px_30px_rgba(17,19,23,0.04)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.35)]"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2.5 max-w-2xl">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-xl bg-blue-600/10 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#5A606D] dark:text-slate-400">
                    06 · Execution Team
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#111317] dark:text-white">
                  Relentless Young Operator Team (10+ Specialists)
                </h3>
                <p className="text-sm text-[#5A606D] dark:text-slate-400 leading-relaxed">
                  Backed by 10+ driven analysts and outbound specialists from top technical
                  institutions who treat every client&apos;s calendar like their own venture.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <div className="flex flex-wrap gap-2">
                  {["Research", "Inbox Ops", "LinkedIn & Social Media"].map((pill) => (
                    <span
                      key={pill}
                      className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-xl bg-[#F6F4EF] dark:bg-[#0D1017] border border-[#E4E0D8] dark:border-white/10 text-[#111317] dark:text-slate-200"
                    >
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      {pill}
                    </span>
                  ))}
                </div>
                <a
                  href="https://calendly.com/codeferno/15-minute-discussions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
                >
                  Meet the Team
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Tilt3DCard>
        </div>
      </div>
    </section>
  );
};

export default Features;
