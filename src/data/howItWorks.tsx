import React from "react";
import { Compass, Users, CalendarCheck2 } from "lucide-react";

export interface ProcessStep {
  number: string;
  phase: string;
  duration: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  deliverables: string[];
}

export const steps: ProcessStep[] = [
  {
    number: "01",
    phase: "ARCHITECTURE",
    duration: "Days 1 – 7",
    icon: <Compass className="h-5 w-5" />,
    title: "ICP Mapping & Pipeline Setup",
    description:
      "Once partnered, we dissect your offer, deal size, and target regions to architect a dedicated outbound pipeline calibrated to high-intent buyers.",
    deliverables: [
      "Target geography & vertical segmentation",
      "Decision-maker qualification rubric",
      "Dedicated outreach domain & sequence setup",
    ],
  },
  {
    number: "02",
    phase: "INTELLIGENCE",
    duration: "Days 7 – 14",
    icon: <Users className="h-5 w-5" />,
    title: "Team Training & Human-Verified Sourcing",
    description:
      "We train a dedicated pod on your value proposition and run our proprietary sourcing tools—followed by manual analyst checks on every single contact.",
    deliverables: [
      "Custom pod trained on your sales narrative",
      "Proprietary lead scraping & enrichment",
      "100% manual verification for contact accuracy",
    ],
  },
  {
    number: "03",
    phase: "CONVERSION",
    duration: "Ongoing",
    icon: <CalendarCheck2 className="h-5 w-5" />,
    title: "Qualified Appointment Booking",
    description:
      "Our team manages multi-channel outreach, handles initial objections, and books vetted decision-makers directly onto your calendar so you focus on closing.",
    deliverables: [
      "Sales-ready meetings booked on your calendar",
      "Pre-call context & prospect brief per meeting",
      "Continuous iteration on reply & show-up rates",
    ],
  },
];
