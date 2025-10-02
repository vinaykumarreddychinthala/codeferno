// CaseStudyPage.jsx

import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const CaseStudyPage = () => {
  return (
    <>
      <Navbar />

      <main className="pt-24 transition-colors duration-300 bg-[#FAF6ED] dark:bg-[#12141C] relative">
        {/* White gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/40 to-transparent dark:from-white/5 dark:to-transparent pointer-events-none"></div>

        {/* Header */}
        <section className="bg-crypto-purple/10 dark:bg-crypto-purple/20 py-16 relative z-10">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white transition-colors duration-300">
              Case Study Of Our Client{" "}
              <a
                href="https://versatechofficial.wixstudio.com/uniq"
                target="_blank"
                rel="noopener noreferrer"
                className="text-crypto-purple hover:underline"
              >
                UNIQ
              </a>
            </h1>
            <p className="mt-4 text-gray-700 dark:text-gray-300 transition-colors duration-300">
              How we helped UNIQ scale their luxury car detailing business.
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 relative z-10">
          <div className="container mx-auto px-4 space-y-12">
           

            {/* Text Section */}
            <div className="space-y-6 text-gray-900 dark:text-white transition-colors duration-300">
              <h2 className="text-2xl font-semibold">Business Analysis of UNIQ</h2>
              <p>
                UNIQ is a luxury car detailing business targeting high-end car owners and outsourcing big detailing projects.
              </p>
              <p>We helped UNIQ in the following ways:</p>
              <ul className="list-disc list-inside space-y-2">
                <li>Area chosen: Europe (The Netherlands & France)</li>
                <li>Provided contact details of top car detailing businesses</li>
                <li>Guided UNIQ's sales team using our strategy</li>
                <li>
                  UNIQ closed various clients; the biggest deal was $7,000/month, earning $44,000 in a few months
                </li>
              </ul>
            </div>

            {/* Process Section */}
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-4 text-gray-900 dark:text-white transition-colors duration-300">
                <h2 className="text-2xl font-semibold">The Process</h2>
                <p>
                  We first researched UNIQ’s niche and suggested strategy improvements. Then we generated contacts based
                  on the research.
                </p>
                <p>
                  All contacts were manually checked after being generated using our proprietary software for accuracy.
                </p>
              </div>
              <div className="rounded-xl overflow-hidden shadow-lg">
                <img
                  src="uniq image.jpeg"
                  alt="Process of UNIQ case study"
                  className="w-full h-auto rounded-xl transition-all"
                />
              </div>
            </div>

            {/* Footer Text */}
            <div className="text-gray-700 dark:text-gray-400 italic text-center transition-colors duration-300">
              Codeferno has the permission of UNIQ to present this case study on our website. All images included are
              placeholders from Unsplash.
            </div>

            {/* Home Button */}
            <div className="mt-8 text-center">
              <a
                href="/"
                className="inline-block px-8 py-3 bg-crypto-purple text-white rounded-xl shadow-lg hover:bg-crypto-light-purple transition-all text-lg font-medium"
              >
                Home
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default CaseStudyPage;
