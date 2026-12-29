import { Linkedin, Send } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#EFECE5] dark:bg-[#0D1017] border-t border-[#E4E0D8] dark:border-white/10 pt-14 pb-8 transition-colors duration-300">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#E4E0D8] dark:border-white/10">
          {/* Brand */}
          <div className="md:col-span-6 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img
                src="/code ferno logo.png"
                alt="CodeFerno logo"
                className="h-8 w-8 rounded-lg object-contain"
              />
              <span className="text-xl font-extrabold tracking-tight text-[#111317] dark:text-white">
                Code<span className="text-blue-600 dark:text-blue-400">Ferno</span>
              </span>
            </Link>
            <p className="text-sm text-[#5A606D] dark:text-slate-400 max-w-sm leading-relaxed">
              B2B appointment setting and qualified outbound pipelines across North America, Europe,
              and the Middle East.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.linkedin.com/company/codeferno/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="CodeFerno LinkedIn"
                className="p-2.5 rounded-xl border border-[#E4E0D8] dark:border-white/10 bg-white dark:bg-white/5 text-[#5A606D] dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://t.me/codeferno"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="CodeFerno Telegram"
                className="p-2.5 rounded-xl border border-[#E4E0D8] dark:border-white/10 bg-white dark:bg-white/5 text-[#5A606D] dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                <Send className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider font-semibold text-[#111317] dark:text-white">
              Explore
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/#features"
                  className="text-[#5A606D] dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Why CodeFerno
                </a>
              </li>
              <li>
                <a
                  href="/#how-it-works"
                  className="text-[#5A606D] dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Our Process
                </a>
              </li>
              <li>
                <a
                  href="/#testimonials"
                  className="text-[#5A606D] dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Client Reviews
                </a>
              </li>
              <li>
                <a
                  href="/#about"
                  className="text-[#5A606D] dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/#faq"
                  className="text-[#5A606D] dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider font-semibold text-[#111317] dark:text-white">
              Legal
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://docs.google.com/document/d/1J4xZOa17QCI8sJCo9e1weB-H5zfTI60ZkNOqLhiRyUI/edit?tab=t.0#heading=h.vqc20gqlpy6h"
                  className="text-[#5A606D] dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://docs.google.com/document/d/1_QrrNK0TZvLXJZh3BXx-bZXKVnRuifZdJ3mNcCfRMoc/edit?usp=sharing"
                  className="text-[#5A606D] dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Terms &amp; Conditions
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#5A606D] dark:text-slate-500">
          <p>&copy; {new Date().getFullYear()} CodeFerno. All rights reserved.</p>
          <p className="font-mono">North America · Europe · Middle East</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
