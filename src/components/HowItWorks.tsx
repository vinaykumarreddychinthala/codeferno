import React, { useState } from "react";
import { ArrowRight } from "lucide-react";

interface FlowNode {
  id: string;
  label: string;
  branch: "root" | "email" | "reddit" | "linkedin" | "outcome";
  description: string;
  // Percentage coordinates for desktop horizontal tree (0-100)
  xPct: number;
  yPct: number;
}

const FLOW_NODES: FlowNode[] = [
  {
    id: "icp",
    label: "ICP Research",
    branch: "root",
    description:
      "We research and decide your Ideal Customer Profile together—defining target verticals, regions, and decision-makers.",
    xPct: 9,
    yPct: 50,
  },
  // Branch 1: Cold Email
  {
    id: "warmup",
    label: "Inbox Warm-Up",
    branch: "email",
    description:
      "We set up dedicated sending domains and warm up inboxes so campaigns land cleanly in primary inboxes.",
    xPct: 30,
    yPct: 18,
  },
  {
    id: "bulk-email",
    label: "Bulk Emails",
    branch: "email",
    description:
      "We send targeted, personalized cold email campaigns to verified ICP prospects at scale.",
    xPct: 50,
    yPct: 18,
  },
  {
    id: "replies",
    label: "Reply Handling",
    branch: "email",
    description:
      "We carry all replies, answer initial questions, filter out non-fits, and qualify genuine buyer intent.",
    xPct: 70,
    yPct: 18,
  },
  // Branch 2: Reddit
  {
    id: "reddit-intent",
    label: "Reddit Intent",
    branch: "reddit",
    description:
      "Intent and keyword-based outreach on Reddit—monitoring active conversations and engaging high-intent buyers.",
    xPct: 48,
    yPct: 50,
  },
  // Branch 3: Company Research -> Direct Outreach
  {
    id: "company-research",
    label: "Company Research",
    branch: "linkedin",
    description:
      "We manually research and shortlist your exact ICP companies along with verified decision-makers.",
    xPct: 34,
    yPct: 82,
  },
  {
    id: "direct-outreach",
    label: "Direct Outreach via LinkedIn",
    branch: "linkedin",
    description:
      "We outreach directly to decision makers of that company via LinkedIn to book qualified discovery calls.",
    xPct: 62,
    yPct: 82,
  },
  // Outcome
  {
    id: "appointments",
    label: "Appointments",
    branch: "outcome",
    description:
      "Qualified, sales-ready meetings booked directly onto your calendar so your team focuses on closing.",
    xPct: 91,
    yPct: 50,
  },
];

const BRANCH_STYLES: Record<FlowNode["branch"], string> = {
  root: "bg-white dark:bg-[#161B26] border-amber-500/70 text-[#111317] dark:text-white hover:border-amber-500",
  email:
    "bg-[#E85D4A] border-[#E85D4A] text-white hover:bg-[#d94d3a]",
  reddit:
    "bg-[#E5A93B] border-[#E5A93B] text-[#111317] hover:bg-[#d4982a]",
  linkedin:
    "bg-[#0F4C81] border-[#0F4C81] text-white hover:bg-[#0c3e6b]",
  outcome:
    "bg-blue-600 border-blue-600 text-white hover:bg-blue-700 shadow-md",
};

const MOBILE_BRANCHES = [
  {
    title: "Cold Email Track",
    nodes: ["warmup", "bulk-email", "replies"],
  },
  {
    title: "Reddit Track",
    nodes: ["reddit-intent"],
  },
  {
    title: "LinkedIn & Company Track",
    nodes: ["company-research", "direct-outreach"],
  },
];

const HowItWorks = () => {
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);
  const activeNode = FLOW_NODES.find((n) => n.id === activeNodeId) ?? null;

  return (
    <section
      id="how-it-works"
      className="py-24 sm:py-28 bg-[#F6F4EF] dark:bg-[#090B10] border-t border-[#E4E0D8] dark:border-white/5 transition-colors duration-300"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400 font-semibold">
              Execution Blueprint
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-[1.12] text-[#111317] dark:text-white">
              How your pipeline{" "}
              <span className="font-serif italic font-normal text-blue-600 dark:text-blue-400">
                branches &amp; converts.
              </span>
            </h2>
          </div>
          <p className="text-[#5A606D] dark:text-slate-400 max-w-sm text-sm leading-relaxed">
            Hover or tap any node in the flow chart to see how each step moves prospects to your
            calendar.
          </p>
        </div>

        {/* Desktop Horizontal Tree Flowchart */}
        <div className="hidden md:block rounded-3xl bg-white dark:bg-[#131823] border border-[#E4E0D8] dark:border-white/10 p-6 lg:p-10 shadow-[0_12px_36px_rgba(17,19,23,0.04)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.4)]">
          <div
            className="relative w-full h-[320px] lg:h-[340px]"
            onMouseLeave={() => setActiveNodeId(null)}
          >
            {/* Rounded Orthogonal Tree Connector Lines (viewBox 1000 x 340) */}
            <svg
              viewBox="0 0 1000 340"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full pointer-events-none"
            >
              {/* Root (90,170) -> Fork Spine at x=195 */}
              <path
                d="M 145 170 L 195 170"
                fill="none"
                className="stroke-[#CBD5E1] dark:stroke-white/20"
                strokeWidth="2"
              />
              {/* Fork to Top Branch (y=61): (195,170) -> (195,61) -> (245,61) */}
              <path
                d="M 195 170 L 195 73 Q 195 61 207 61 L 245 61"
                fill="none"
                className="stroke-[#CBD5E1] dark:stroke-white/20"
                strokeWidth="2"
              />
              {/* Top Branch straight connectors: Warm-Up -> Bulk -> Replies -> Merge Spine (x=805) */}
              <path
                d="M 355 61 L 445 61 M 555 61 L 645 61 M 755 61 L 793 61 Q 805 61 805 73 L 805 170"
                fill="none"
                className="stroke-[#CBD5E1] dark:stroke-white/20"
                strokeWidth="2"
              />

              {/* Middle Branch (y=170): Root Spine -> Reddit Intent -> Merge Spine */}
              <path
                d="M 195 170 L 420 170 M 540 170 L 805 170"
                fill="none"
                className="stroke-[#CBD5E1] dark:stroke-white/20"
                strokeWidth="2"
              />

              {/* Fork to Bottom Branch (y=279): (195,170) -> (195,279) -> (280,279) */}
              <path
                d="M 195 170 L 195 267 Q 195 279 207 279 L 280 279"
                fill="none"
                className="stroke-[#CBD5E1] dark:stroke-white/20"
                strokeWidth="2"
              />
              {/* Bottom Branch connectors: Company Research -> Direct Outreach -> Merge Spine */}
              <path
                d="M 405 279 L 555 279 M 685 279 L 793 279 Q 805 279 805 267 L 805 170"
                fill="none"
                className="stroke-[#CBD5E1] dark:stroke-white/20"
                strokeWidth="2"
              />

              {/* Merge Spine (805,170) -> Appointments (855,170) */}
              <path
                d="M 805 170 L 855 170"
                fill="none"
                className="stroke-[#CBD5E1] dark:stroke-white/20"
                strokeWidth="2"
              />
            </svg>

            {/* Interactive Nodes */}
            {FLOW_NODES.map((node) => {
              const isActive = activeNodeId === node.id;
              const popBelow = node.yPct < 30;

              return (
                <div
                  key={node.id}
                  style={{ left: `${node.xPct}%`, top: `${node.yPct}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                    isActive ? "z-40" : "z-10"
                  }`}
                >
                  <button
                    type="button"
                    onMouseEnter={() => setActiveNodeId(node.id)}
                    onFocus={() => setActiveNodeId(node.id)}
                    onBlur={() => setActiveNodeId((prev) => (prev === node.id ? null : prev))}
                    onClick={() =>
                      setActiveNodeId((prev) => (prev === node.id ? null : node.id))
                    }
                    aria-expanded={isActive}
                    className={`px-3.5 lg:px-4 py-2.5 rounded-xl border text-xs lg:text-[13px] font-semibold whitespace-nowrap transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      BRANCH_STYLES[node.branch]
                    } ${isActive ? "scale-105 shadow-lg ring-2 ring-blue-500/30" : "shadow-sm"}`}
                  >
                    {node.label}
                  </button>

                  {/* Hover / Focus Pop-up Description */}
                  {isActive && (
                    <div
                      role="tooltip"
                      className={`absolute z-30 w-64 rounded-xl bg-[#111317] text-white dark:bg-white dark:text-[#111317] p-3.5 text-xs leading-relaxed shadow-xl pointer-events-none ${
                        popBelow ? "top-full mt-2.5" : "bottom-full mb-2.5"
                      } ${
                        node.xPct > 75
                          ? "right-0"
                          : node.xPct < 20
                          ? "left-0"
                          : "left-1/2 -translate-x-1/2"
                      }`}
                    >
                      <p className="font-bold mb-1">{node.label}</p>
                      <p className="opacity-90">{node.description}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Vertical Tree Layout */}
        <div className="md:hidden space-y-4">
          {FLOW_NODES.filter((n) => n.id === "icp").map((root) => (
            <div key={root.id} className="space-y-4">
              <button
                type="button"
                onClick={() => setActiveNodeId((prev) => (prev === root.id ? null : root.id))}
                className={`w-full text-left px-4 py-3 rounded-xl border font-semibold text-sm ${BRANCH_STYLES[root.branch]}`}
              >
                {root.label}
                {activeNodeId === root.id && (
                  <p className="mt-2 text-xs font-normal opacity-85">{root.description}</p>
                )}
              </button>

              <div className="pl-4 border-l-2 border-[#D8D3C8] dark:border-white/15 space-y-4">
                {MOBILE_BRANCHES.map((branch) => (
                  <div key={branch.title} className="space-y-2">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#5A606D] dark:text-slate-400">
                      {branch.title}
                    </p>
                    <div className="flex flex-col gap-2">
                      {branch.nodes.map((nodeId) => {
                        const node = FLOW_NODES.find((n) => n.id === nodeId)!;
                        const isOpen = activeNodeId === node.id;
                        return (
                          <button
                            key={node.id}
                            type="button"
                            onClick={() =>
                              setActiveNodeId((prev) => (prev === node.id ? null : node.id))
                            }
                            className={`w-full text-left px-4 py-2.5 rounded-xl border text-xs font-semibold ${BRANCH_STYLES[node.branch]}`}
                          >
                            {node.label}
                            {isOpen && (
                              <p className="mt-1.5 text-xs font-normal opacity-90">
                                {node.description}
                              </p>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {FLOW_NODES.filter((n) => n.id === "appointments").map((outcome) => (
                <button
                  key={outcome.id}
                  type="button"
                  onClick={() =>
                    setActiveNodeId((prev) => (prev === outcome.id ? null : outcome.id))
                  }
                  className={`w-full text-left px-4 py-3 rounded-xl border font-semibold text-sm ${BRANCH_STYLES[outcome.branch]}`}
                >
                  {outcome.label}
                  {activeNodeId === outcome.id && (
                    <p className="mt-2 text-xs font-normal opacity-90">{outcome.description}</p>
                  )}
                </button>
              ))}
            </div>
          ))}
        </div>

        {/* Status Bar / Selected Node Preview + CTA */}
        <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-[#E4E0D8] dark:border-white/10 bg-white/80 dark:bg-[#131823]/75 px-5 py-3.5">
          <p className="text-xs sm:text-sm text-[#5A606D] dark:text-slate-300">
            {activeNode ? (
              <>
                <span className="font-semibold text-[#111317] dark:text-white">
                  {activeNode.label}:
                </span>{" "}
                {activeNode.description}
              </>
            ) : (
              "Hover or tap any leaf above to inspect how that stage operates."
            )}
          </p>
          <a
            href="https://calendly.com/codeferno/15-minute-discussions"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline shrink-0"
          >
            Start with ICP Research <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
