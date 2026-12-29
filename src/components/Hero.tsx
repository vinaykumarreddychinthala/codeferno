import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, useReducedMotion } from "framer-motion";
import OutboundFootprint from "./OutboundFootprint";

const Hero = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden bg-[#F6F4EF] dark:bg-[#090B10] bg-grid-architectural transition-colors duration-300">
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Editorial Copy */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 border border-[#E4E0D8] dark:border-white/10 bg-white/80 dark:bg-white/5 backdrop-blur-md shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
              <span className="font-mono text-[11px] uppercase tracking-wider font-medium text-[#5A606D] dark:text-slate-300">
                B2B Outbound &amp; Appointment Setting
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.035em] leading-[1.06] text-[#111317] dark:text-white">
              Sales-ready meetings with{" "}
              <span className="font-serif italic font-normal text-blue-600 dark:text-blue-400">
                verified
              </span>{" "}
              decision-makers.
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg leading-relaxed text-[#5A606D] dark:text-slate-300 max-w-xl">
              CodeFerno builds private outbound pipelines for B2B businesses. Using targeted cold
              emails, LinkedIn, and Reddit—backed by manual human QA—we put exclusive,
              budget-qualified prospects directly onto your calendar.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <a
                href="https://calendly.com/codeferno/15-minute-discussions"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  className="w-full sm:w-auto h-12 px-7 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-[0_10px_28px_-6px_rgba(37,99,235,0.45)] transition-all"
                >
                  Book a 15-Min Discovery
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </a>

              <a href="#how-it-works">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto h-12 px-6 rounded-xl border-[#D8D3C8] dark:border-white/15 bg-white/70 dark:bg-white/5 text-[#111317] dark:text-white hover:bg-white dark:hover:bg-white/10 font-medium"
                >
                  See Our Process
                </Button>
              </a>
            </div>

            {/* Proof Metrics Bar */}
            <div className="pt-6 border-t border-[#E4E0D8] dark:border-white/10 grid grid-cols-3 gap-4 sm:gap-6 max-w-lg">
              <div>
                <p className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-[#111317] dark:text-white">
                  $500K+
                </p>
                <p className="text-xs sm:text-sm text-[#5A606D] dark:text-slate-400 mt-0.5">
                  Client Revenue Impact
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-[#111317] dark:text-white">
                  12+
                </p>
                <p className="text-xs sm:text-sm text-[#5A606D] dark:text-slate-400 mt-0.5">
                  B2B Partners Served
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-[#111317] dark:text-white">
                  8
                </p>
                <p className="text-xs sm:text-sm text-[#5A606D] dark:text-slate-400 mt-0.5">
                  Active Countries
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Flow Diagram + Dotted Map Section */}
          <div className="lg:col-span-7">
            <OutboundFootprint />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
