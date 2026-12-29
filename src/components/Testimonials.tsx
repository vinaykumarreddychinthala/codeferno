import { Play } from "lucide-react";
import { videoTestimonials } from "../data/testimonials";
import { Tilt3DCard } from "./Tilt3DCard";

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="py-24 sm:py-28 bg-[#EFECE5] dark:bg-[#0D1017] border-t border-[#E4E0D8] dark:border-white/5 transition-colors duration-300"
    >
      <div className="container mx-auto px-4 max-w-6xl space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400 font-semibold">
              Client Proof
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#111317] dark:text-white">
              Hear directly from{" "}
              <span className="font-serif italic font-normal text-blue-600 dark:text-blue-400">
                our partners.
              </span>
            </h2>
          </div>
          <p className="text-sm text-[#5A606D] dark:text-slate-400 max-w-sm">
            Unedited client video testimonials from active B2B outbound engagements.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 perspective-1200">
          {videoTestimonials.map((video) => (
            <Tilt3DCard
              key={video.id}
              maxTilt={5}
              className="rounded-2xl border border-[#E4E0D8] dark:border-white/10 bg-white dark:bg-[#131823] p-3.5 shadow-[0_8px_28px_rgba(17,19,23,0.05)]"
            >
              <div className="aspect-video overflow-hidden rounded-xl bg-black">
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${video.id}`}
                  title={video.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
              <div className="flex items-center justify-between pt-3 px-1">
                <span className="text-sm font-semibold text-[#111317] dark:text-white flex items-center gap-1.5">
                  <Play className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                  {video.title}
                </span>
                <span className="font-mono text-[11px] text-[#5A606D] dark:text-slate-400">
                  {video.label}
                </span>
              </div>
            </Tilt3DCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
