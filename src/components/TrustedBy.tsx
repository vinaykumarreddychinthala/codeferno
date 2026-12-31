import React from "react";

export interface ClientLogo {
  name: string;
  src?: string;
  href?: string;
  invertOnLightPill?: boolean;
  wordmark?: "learn-earn" | "hope-network";
}

/**
 * Previous client logos stored in /public/prev_clients_logos/ + text wordmarks
 */
export const CLIENT_LOGOS: ClientLogo[] = [
  { name: "5C Virtual Assistance", src: "/prev_clients_logos/5C_virtual_assistance.png" },
  { name: "Blue Waves Digital", src: "/prev_clients_logos/blue waves digital.png" },
  { name: "Cynxt", src: "/prev_clients_logos/cynxt.png" },
  { name: "InfiStack Technologies", src: "/prev_clients_logos/infistack technologies.png" },
  { name: "Skip The Noise", src: "/prev_clients_logos/skip the noise.png" },
  { name: "Social Exceed", src: "/prev_clients_logos/social exceed.png" },
  { name: "SynapseBN", src: "/prev_clients_logos/synapsebn.png", invertOnLightPill: true },
  { name: "UPilot", src: "/prev_clients_logos/upilot.png" },
  { name: "Learn & Earn", wordmark: "learn-earn" },
  { name: "Hope Network", wordmark: "hope-network" },
];

const renderWordmark = (logo: ClientLogo) => {
  if (logo.wordmark === "learn-earn") {
    return (
      <span className="inline-flex items-center gap-1.5 font-display font-extrabold tracking-tight text-lg sm:text-xl text-[#111317] whitespace-nowrap select-none">
        <span>Learn</span>
        <span className="inline-flex items-center justify-center h-6 w-6 rounded-md bg-emerald-600 text-white text-xs font-bold">
          &amp;
        </span>
        <span>Earn</span>
      </span>
    );
  }

  if (logo.wordmark === "hope-network") {
    return (
      <span className="inline-flex items-center gap-2 font-display whitespace-nowrap select-none">
        <span className="h-2.5 w-2.5 rounded-full bg-blue-600 ring-4 ring-blue-600/15" />
        <span className="text-base sm:text-lg font-extrabold tracking-tight text-[#111317]">
          HOPE
        </span>
        <span className="text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#5A606D]">
          Network
        </span>
      </span>
    );
  }

  return null;
};

const TrustedBy: React.FC = () => {
  return (
    <section
      aria-label="Trusted by"
      className="py-12 sm:py-16 bg-[#EFECE5] dark:bg-[#0D1017] border-y border-[#E4E0D8] dark:border-white/10 overflow-hidden transition-colors duration-300"
    >
      <div className="container mx-auto px-4 max-w-6xl mb-6 sm:mb-8">
        <p className="text-center text-xs uppercase tracking-[0.18em] text-[#5A606D] dark:text-slate-400 font-semibold">
          Trusted By Growing B2B Teams
        </p>
      </div>

      {/* Seamless Infinite Horizontal Marquee */}
      <div
        className="relative w-full overflow-hidden group"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
        }}
      >
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] will-change-transform">
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              aria-hidden={dupIndex === 1}
              className="flex items-center gap-5 sm:gap-9 px-2.5 sm:px-4 shrink-0"
            >
              {CLIENT_LOGOS.map((logo, idx) => {
                const content = logo.src ? (
                  <img
                    src={logo.src}
                    alt={dupIndex === 0 ? logo.name : ""}
                    className={`h-8 sm:h-11 w-auto max-w-[145px] sm:max-w-[180px] object-contain transition-transform duration-200 group-hover/pill:scale-105 ${
                      logo.invertOnLightPill ? "invert hue-rotate-180" : ""
                    }`}
                  />
                ) : (
                  <div className="transition-transform duration-200 group-hover/pill:scale-105">
                    {renderWordmark(logo)}
                  </div>
                );

                return (
                  <div
                    key={`${dupIndex}-${logo.name}-${idx}`}
                    className="group/pill flex items-center justify-center shrink-0 rounded-xl sm:rounded-2xl bg-white/95 border border-[#E4E0D8] dark:border-white/15 px-5 py-3 sm:px-7 sm:py-4 shadow-sm hover:shadow-md transition-shadow"
                  >
                    {logo.href && dupIndex === 0 ? (
                      <a
                        href={logo.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={logo.name}
                      >
                        {content}
                      </a>
                    ) : (
                      content
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;
