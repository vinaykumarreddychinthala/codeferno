import React from "react";
import { ShieldCheck, Lock, Crosshair, Scale, Sparkles, Globe2 } from "lucide-react";

export interface FeatureItem {
  tag: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  metric: string;
  span?: string;
}

export const features: FeatureItem[] = [
  {
    tag: "01 / EXCLUSIVITY",
    icon: <Lock className="h-5 w-5" />,
    title: "100% Exclusive Prospect Ownership",
    description:
      "Every prospect we research, verify, and book is dedicated strictly to your pipeline. We never recycle lists or resell leads across competing accounts.",
    metric: "0% Shared Leads",
    span: "lg:col-span-2",
  },
  {
    tag: "02 / VERIFICATION",
    icon: <Crosshair className="h-5 w-5" />,
    title: "Software Sourcing + Human QA",
    description:
      "Proprietary enrichment locates decision-makers fast, then our analysts manually verify role, intent, and financial fit before outreach.",
    metric: "2-Layer Audit",
  },
  {
    tag: "03 / TRANSPARENCY",
    icon: <ShieldCheck className="h-5 w-5" />,
    title: "Radical Pipeline Clarity",
    description:
      "You see the exact ICP criteria, outreach messaging, and qualification notes behind every booked conversation—no black-box retainers.",
    metric: "Full Visibility",
  },
  {
    tag: "04 / ECONOMICS",
    icon: <Scale className="h-5 w-5" />,
    title: "Fair Qualification Standards",
    description:
      "If you flag a meeting with valid reasons showing it fell short of agreed ICP criteria, we review it fairly and don't count it against your quota.",
    metric: "Client-First Policy",
  },
  {
    tag: "05 / FOOTPRINT",
    icon: <Globe2 className="h-5 w-5" />,
    title: "Cross-Border Reach",
    description:
      "Active outbound campaigns booking decision-makers across North America, Europe (Netherlands, France, UK), and the Middle East.",
    metric: "8 Countries",
  },
  {
    tag: "06 / EXECUTION",
    icon: <Sparkles className="h-5 w-5" />,
    title: "Relentless Young Operator Team",
    description:
      "Backed by 10+ driven analysts and SDRs from top technical institutions who treat every client's calendar like their own venture.",
    metric: "10+ Specialists",
    span: "lg:col-span-2",
  },
];
