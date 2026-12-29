import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Tilt3DCard } from "./Tilt3DCard";

const CTA = () => {
  return (
    <section className="py-24 sm:py-28 bg-[#F6F4EF] dark:bg-[#090B10] border-t border-[#E4E0D8] dark:border-white/5 transition-colors duration-300">
      <div className="container mx-auto px-4 max-w-5xl perspective-1200">
        <Tilt3DCard
          maxTilt={4}
          className="relative rounded-3xl overflow-hidden bg-[#111317] dark:bg-[#131823] border border-white/10 p-9 sm:p-14 text-center shadow-[0_32px_72px_-16px_rgba(17,19,23,0.45)]"
        >
          {/* Ambient radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.28),transparent_65%)]"
          />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6 preserve-3d">
            <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-blue-400">
              Ready to Scale Outbound?
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.1] translate-z-6">
              Put verified buyers on your{" "}
              <span className="font-serif italic font-normal text-blue-400">calendar</span>{" "}
              every week.
            </h2>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Partner with CodeFerno for exclusive B2B appointment setting, long-term marketing
              partnerships, or hands-on sales team training.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-3.5 pt-2 translate-z-6">
              <a
                href="https://calendly.com/codeferno/15-minute-discussions"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  className="w-full sm:w-auto h-12 px-8 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold shadow-lg"
                >
                  Schedule a 15-Min Call
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </a>

              <a href="#how-it-works">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto h-12 px-7 rounded-xl border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white font-medium"
                >
                  Explore Our Process
                </Button>
              </a>
            </div>
          </div>
        </Tilt3DCard>
      </div>
    </section>
  );
};

export default CTA;
