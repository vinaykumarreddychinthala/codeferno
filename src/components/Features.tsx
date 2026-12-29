import { features } from "../data/featuresData";
import { Tilt3DCard } from "./Tilt3DCard";

const Features = () => {
  return (
    <section
      id="features"
      className="py-24 sm:py-28 bg-[#EFECE5] dark:bg-[#0D1017] border-t border-[#E4E0D8] dark:border-white/5 transition-colors duration-300"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400 font-semibold">
              Why CodeFerno
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-[1.12] text-[#111317] dark:text-white">
              Built on lead exclusivity,{" "}
              <span className="font-serif italic font-normal text-blue-600 dark:text-blue-400">
                not volume games.
              </span>
            </h2>
          </div>
          <p className="text-[#5A606D] dark:text-slate-400 max-w-md text-sm sm:text-base leading-relaxed">
            Most agencies flood your inbox with unvetted contacts. We operate as an extension of
            your revenue team with strict qualification guardrails.
          </p>
        </div>

        {/* 3D Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 perspective-1200">
          {features.map((feature, index) => (
            <Tilt3DCard
              key={index}
              maxTilt={6}
              className={`rounded-2xl bg-white dark:bg-[#131823] border border-[#E4E0D8] dark:border-white/10 p-6 sm:p-7 shadow-[0_8px_30px_rgba(17,19,23,0.04)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.35)] flex flex-col justify-between ${
                feature.span ?? ""
              }`}
            >
              <div className="preserve-3d space-y-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-wider text-[#5A606D] dark:text-slate-400">
                    {feature.tag}
                  </span>
                  <span className="font-mono text-[11px] font-medium px-2.5 py-1 rounded-full bg-blue-600/10 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300 border border-blue-600/15 dark:border-blue-400/20">
                    {feature.metric}
                  </span>
                </div>

                <div className="h-11 w-11 rounded-xl bg-[#F6F4EF] dark:bg-white/5 border border-[#E4E0D8] dark:border-white/10 flex items-center justify-center text-blue-600 dark:text-blue-400 translate-z-6">
                  {feature.icon}
                </div>

                <div className="space-y-2 translate-z-6">
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#111317] dark:text-white">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#5A606D] dark:text-slate-400">
                    {feature.description}
                  </p>
                </div>
              </div>
            </Tilt3DCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
