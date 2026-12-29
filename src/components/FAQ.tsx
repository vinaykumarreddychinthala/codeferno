import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowUpRight } from "lucide-react";
import { faqItems } from "../data/faqData";

const FAQ = () => {
  return (
    <section
      id="faq"
      className="py-24 sm:py-28 bg-[#F6F4EF] dark:bg-[#090B10] border-t border-[#E4E0D8] dark:border-white/5 transition-colors duration-300"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Sticky Header */}
          <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-28 lg:self-start">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400 font-semibold">
              FAQ
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.12] text-[#111317] dark:text-white">
              Straight answers on{" "}
              <span className="font-serif italic font-normal text-blue-600 dark:text-blue-400">
                qualification &amp; terms.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#5A606D] dark:text-slate-400 leading-relaxed">
              Everything you need to know about how we source leads, define qualification, and
              structure engagements.
            </p>
            <div className="pt-2">
              <a
                href="https://calendly.com/codeferno/15-minute-discussions"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
              >
                Have a specific ICP question? Ask on a quick call
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Accordion */}
          <div className="lg:col-span-7">
            <Accordion type="single" collapsible className="space-y-3.5">
              {faqItems.map((item, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-white dark:bg-[#131823] border border-[#E4E0D8] dark:border-white/10 rounded-2xl overflow-hidden px-6 transition-colors"
                >
                  <AccordionTrigger className="py-5 text-left text-base font-semibold text-[#111317] dark:text-white hover:text-blue-600 dark:hover:text-blue-400 hover:no-underline">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-sm leading-relaxed text-[#5A606D] dark:text-slate-400">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
