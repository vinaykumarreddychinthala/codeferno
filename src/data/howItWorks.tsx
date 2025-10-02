import React from "react";
import { Download, Wallet, BarChart4, Compass } from "lucide-react";
import { RiTeamLine } from "react-icons/ri";

export const steps = [
    {
      number: "01",
      icon: <Compass className="h-6 w-6" />,
      title: "Onboarding Process",
      description: "Once the deal is confirmed, we onboard the client and begin setting up their leads pipeline. This process typically takes a few days to a couple of weeks, depending on requirements."
    },
    {
      number: "02",
      icon: <RiTeamLine className="h-6 w-6"/>,
      title: "Training & Lead Generation",
      description: "After establishing the pipeline, we train our team specifically for the client and customize our tools to generate contacts tailored to their needs which our team reaches out to."
    },
    {
      number: "03",
      icon: <BarChart4 className="h-6 w-6" />,
      title: "Appointment Booking",
      description: "With onboarding and training complete, we start booking qualified appointments for the client."
    }
  ];
  