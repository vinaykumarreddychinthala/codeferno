import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@/components/ui/accordion";

import { faqItems } from '../data/faqData';

const FAQ = () => {
  return (
    <section
      id="faq"
      className="py-24 transition-colors duration-300 bg-[#FAF6ED] dark:bg-black"
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white transition-colors duration-300">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-700 dark:text-gray-400 max-w-2xl mx-auto transition-colors duration-300">
            We have answered some of the most common questions here
          </p>
        </div>

        {/* Accordion */}
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqItems.map((item, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden animate-on-scroll transition-colors duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <AccordionTrigger className="px-6 py-4 text-gray-900 dark:text-white hover:text-crypto-purple hover:no-underline transition-colors duration-300">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-4 text-gray-700 dark:text-gray-400 transition-colors duration-300">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
