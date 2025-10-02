import { Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="transition-colors duration-300 bg-[#FAF6ED] dark:bg-[#12141C] pt-10 pb-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-0 pb-6">
          {/* Logo + Description */}
          <div className="flex flex-col">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 transition-colors duration-300">
              Code<span className="text-crypto-purple">Ferno</span>
            </h2>
            <p className="text-gray-700 dark:text-gray-400 text-sm mb-2 max-w-xs transition-colors duration-300">
              Codeferno helps businesses close more clients by booking more appointments for them.
            </p>
            <div className="flex space-x-3">
              <a
                href="https://www.instagram.com/codeferno/"
                target="_blank"
                className="text-gray-700 dark:text-gray-400 hover:text-crypto-purple transition-colors"
              >
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </a>
              <a
                href="https://www.linkedin.com/company/codeferno/"
                target="_blank"
                className="text-gray-700 dark:text-gray-400 hover:text-crypto-purple transition-colors"
              >
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-gray-900 dark:text-white font-medium mb-2 transition-colors duration-300">
              Company
            </h3>
            <ul className="space-y-1">
              <li>
                <a target='blank'
                  href="https://docs.google.com/document/d/1J4xZOa17QCI8sJCo9e1weB-H5zfTI60ZkNOqLhiRyUI/edit?tab=t.0#heading=h.vqc20gqlpy6h"
                  className="text-gray-700 dark:text-gray-400 hover:text-crypto-purple transition-colors text-sm"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a target='blank'
                  href="https://docs.google.com/document/d/1_QrrNK0TZvLXJZh3BXx-bZXKVnRuifZdJ3mNcCfRMoc/edit?usp=sharing"
                  className="text-gray-700 dark:text-gray-400 hover:text-crypto-purple transition-colors text-sm"
                >
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-white/10 pt-4 text-center transition-colors duration-300">
          <p className="text-gray-700 dark:text-gray-400 text-sm transition-colors duration-300">
            &copy; 2025 Codeferno - All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
