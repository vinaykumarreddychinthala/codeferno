import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
   <section className="relative min-h-screen flex flex-col justify-center transition-colors duration-300
                    bg-[#FAF6ED] text-gray-900 dark:bg-black dark:text-white">
      <div className="container mx-auto px-4 py-20">
        <div className="flex flex-col lg:flex-row items-center">
          {/* Left text */}
          <div className="lg:w-1/2">
            {/* Tag */}
            <div className="inline-flex items-center rounded-full px-4 py-1.5 mb-6 border transition-colors
                            border-gray-300 dark:border-white/20
                            bg-white/50 dark:bg-black/50">
                              <span className="text-xs mr-1">Find
</span>
              <span className="text-xs font-medium mr-1 text-blue-500">Qualified Prospects</span>
              <span className="text-xs">For Your Business
</span>
              <ChevronRight className="h-4 w-4 ml-1" />
            </div>

            {/* Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
             Filling Your Calendar with Sales-Ready Appointments
            </h1>

            {/* Sub text */}
            <p className="text-lg mb-8 max-w-lg">
              Codeferno delivers reliable, sales-ready appointments, helping you focus on building relationships and closing deals.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
             <a target="blank" href="https://calendly.com/codeferno/15-minute-discussions">
              <Button
                size="lg"
                className="px-8 py-6 bg-gray-900 text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
              >
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button></a>
            </div>

            {/* Stats */}
            <div className="mt-8 flex items-center space-x-6">
              <div>
                <p className="text-2xl font-bold">$200k+</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Revenue Generated</p>
              </div>
              <div className="h-12 w-px bg-gray-400 dark:bg-gray-600"></div>
              <div>
                <p className="text-2xl font-bold">40+</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Clients</p>
              </div>
              <div className="h-12 w-px bg-gray-400 dark:bg-gray-600"></div>
              <div>
                <p className="text-2xl font-bold">8</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Countries</p>
              </div>
            </div>
          </div>

          {/* Right image */}
          <div className="lg:w-1/2 mt-12 lg:mt-0">
            <div className="relative max-w-md mx-auto">
              <img
                src="heroimg2.jpg"
                alt="Trading platform dashboard"
                className="rounded-xl shadow-xl border transition-colors border-gray-300 dark:border-white/20"
              />

              {/* Floating Card: Top-left */}
              <div className="absolute -left-6 -top-6 rounded-lg p-4 border shadow-lg backdrop-blur-md transition-colors
                              bg-white/80 dark:bg-black/80
                              border-gray-300 dark:border-white/20">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-full flex items-center justify-center bg-gray-200 dark:bg-gray-700">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 text-black dark:text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Lead Type</p>
                    <p className="text-lg font-bold">Exclusive</p>
                  </div>
                </div>
              </div>

              {/* Floating Card: Bottom-right */}
              <div className="absolute -right-6 -bottom-6 rounded-lg p-4 border shadow-lg backdrop-blur-md transition-colors
                              bg-black/80 dark:bg-white/80
                              border-gray-300 dark:border-white/20">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-full flex items-center justify-center bg-green-400/30 dark:bg-green-600/30">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 text-green-600 dark:text-green-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 ">Avg Traffic Increase</p>
                    <p className="text-lg font-bold text-green-600 dark:text-green-500">+5%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
