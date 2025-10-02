import { Button } from "@/components/ui/button";
import { steps } from "../data/howItWorks";

const HowItWorks = () => {
  return (
    <section
  id="how-it-works"
  className="py-24 transition-colors duration-300 bg-[#FAF6ED] dark:bg-black"
>
  <div className="container mx-auto px-4">
    <div className="text-center mb-16">
      <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white transition-colors duration-300">
        Our Process
      </h2>
      <p className="text-gray-700 dark:text-gray-400 max-w-2xl mx-auto transition-colors duration-300">
        From onboarding to delivering qualified leads, our streamlined process ensures efficiency, transparency, and results every step of the way.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {steps.map((step, index) => (
        <div
          key={index}
          className="relative rounded-xl p-8 border transition-all duration-300 bg-white/90 dark:bg-[#111827] border-gray-200 dark:border-gray-700 animate-on-scroll"
          style={{ animationDelay: `${index * 0.2}s` }}
        >
          <span className="absolute -top-4 -left-4 bg-crypto-blue border rounded-md border-crypto-purple/30 text-crypto-purple font-bold text-xl px-3 py-1">
            {step.number}
          </span>
          <div className="bg-crypto-purple/20 dark:bg-crypto-purple/20 rounded-xl w-12 h-12 flex items-center justify-center mb-6 text-crypto-purple group-hover:bg-crypto-purple/30 transition-colors duration-300">
            {step.icon}
          </div>
          <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white transition-colors duration-300">
            {step.title}
          </h3>
          <p className="text-gray-700 dark:text-gray-400 transition-colors duration-300">
            {step.description}
          </p>
        </div>
      ))}
    </div>

   
  </div>
</section>
  );
};

export default HowItWorks;
