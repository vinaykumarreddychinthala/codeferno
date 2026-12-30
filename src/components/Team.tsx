import { Tilt3DCard } from "./Tilt3DCard";

const teamMembers = [
  {
    name: "Agrim Chaurasia",
    role: "CEO",
    tag: "STRATEGY & OPERATIONS",
    description:
      "Agrim brings hands-on entrepreneurial experience across multiple ventures, leading client partnerships, offer positioning, and campaign delivery at CodeFerno.",
    avatar: "/founder.jpg",
    imageClass: "object-top",
  },
  {
    name: "Vinay Kumar Reddy Chinthala",
    role: "COO",
    tag: "SYSTEMS & ENGINEERING · IIT GOA",
    description:
      "Currently studying at IIT Goa, Vinay pairs a strong technical background with a passion for business—researching and building streamlined workflows that help companies scale.",
    avatar: "/vinay_3.jpeg",
    imageClass: "object-top scale-140 origin-top",
  },
];

const Team = () => {
  return (
    <section
      id="about"
      className="py-24 sm:py-28 bg-[#EFECE5] dark:bg-[#0D1017] border-t border-[#E4E0D8] dark:border-white/5 transition-colors duration-300"
    >
      <div className="container guimx-auto px-4 max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400 font-semibold">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#111317] dark:text-white">
              Meet the{" "}
              <span className="font-serif italic font-normal text-blue-600 dark:text-blue-400">
                founders
              </span>{" "}
              behind the pipeline.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#5A606D] dark:text-slate-400 max-w-md">
            Supported by a 10+ person research and outbound execution team committed to accountable
            B2B growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 perspective-1200">
          {teamMembers.map((member) => (
            <Tilt3DCard
              key={member.name}
              maxTilt={6}
              className="rounded-3xl bg-white dark:bg-[#131823] border border-[#E4E0D8] dark:border-white/10 p-7 sm:p-9 shadow-[0_12px_36px_rgba(17,19,23,0.05)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.4)]"
            >
              <div className="preserve-3d flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <div className="relative shrink-0 translate-z-6">
                  <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-blue-600/30 dark:border-blue-400/30 ring-4 ring-blue-600/5 dark:ring-blue-400/10 shadow-md bg-[#F6F4EF] dark:bg-[#0D1017]">
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className={`w-full h-full object-cover ${member.imageClass}`}
                    />
                  </div>
                  <span className="absolute bottom-0 right-0 px-2.5 py-0.5 rounded-full font-mono text-[10px] font-semibold bg-blue-600 text-white shadow-md">
                    {member.role}
                  </span>
                </div>

                <div className="space-y-2.5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold">
                    {member.tag}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#111317] dark:text-white">
                    {member.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#5A606D] dark:text-slate-400">
                    {member.description}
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

export default Team;
