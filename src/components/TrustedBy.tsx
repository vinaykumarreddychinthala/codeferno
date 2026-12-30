import React from "react";

export interface ClientLogo {
  name: string;
  src: string;
  href?: string;
  invertOnLightPill?: boolean;
}

/**
 * Previous client logos stored in /public/prev_clients_logos/
 */
export const CLIENT_LOGOS: ClientLogo[] = [
  { name: "Blue Waves Digital", src: "/prev_clients_logos/blue waves digital.png" },
  { name: "Cynxt", src: "/prev_clients_logos/cynxt.png" },
  { name: "InfiStack Technologies", src: "/prev_clients_logos/infistack technologies.png" },
  { name: "Skip The Noise", src: "/prev_clients_logos/skip the noise.png" },
  { name: "Social Exceed", src: "/prev_clients_logos/social exceed.png" },
  { name: "SynapseBN", src: "/prev_clients_logos/synapsebn.png", invertOnLightPill: true },
  { name: "UPilot", src: "/prev_clients_logos/upilot.png" },
];

const TrustedBy: React.FC = () => {
  return (
    <section
      aria-label="Trusted by"
      className="py-14 sm:py-16 bg-[#EFECE5] dark:bg-[#0D1017] border-y border-[#E4E0D8] dark:border-white/10 overflow-hidden transition-colors duration-300"
    >
      <div className="container mx-auto px-4 max-w-6xl mb-8">
        <p className="text-center font-mono text-xs uppercase tracking-[0.22em] text-[#5A606D] dark:text-slate-400 font-semibold">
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
              className="flex items-center gap-8 sm:gap-10 px-4 sm:px-5 shrink-0"
            >
              {CLIENT_LOGOS.map((logo, idx) => {
                const img = (
                  <img
                    src={logo.src}
                    alt={dupIndex === 0 ? logo.name : ""}
                    className={`h-10 sm:h-12 w-auto max-w-[180px] object-contain transition-transform duration-200 group-hover/pill:scale-105 ${
                      logo.invertOnLightPill ? "invert hue-rotate-180" : ""
                    }`}
                  />
                );

                return (
                  <div
                    key={`${dupIndex}-${logo.name}-${idx}`}
                    className="group/pill flex items-center justify-center shrink-0 rounded-2xl bg-white/95 border border-[#E4E0D8] dark:border-white/15 px-7 py-4 shadow-sm hover:shadow-md transition-shadow"
                  >
                    {logo.href && dupIndex === 0 ? (
                      <a
                        href={logo.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={logo.name}
                      >
                        {img}
                      </a>
                    ) : (
                      img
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
