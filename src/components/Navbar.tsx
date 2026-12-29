import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Sun, Moon, ArrowUpRight } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Why Us", href: "/#features" },
    { label: "Process", href: "/#how-it-works" },
    { label: "Results", href: "/#testimonials" },
    { label: "About Us", href: "/#about" },
    { label: "FAQ", href: "/#faq" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 pointer-events-none">
      <nav
        className={`mx-auto max-w-6xl pointer-events-auto rounded-2xl transition-all duration-300 border ${
          isScrolled
            ? "bg-[#F6F4EF]/85 dark:bg-[#090B10]/85 backdrop-blur-xl border-[#E4E0D8] dark:border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.06)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.45)] py-3 px-5"
            : "bg-transparent border-transparent py-3 px-2"
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <img
              src="/code ferno logo.png"
              alt="CodeFerno logo"
              className="h-8 w-8 rounded-lg object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <span className="text-xl font-extrabold tracking-tight text-[#111317] dark:text-white">
              Code<span className="text-blue-600 dark:text-blue-400">Ferno</span>
            </span>
          </Link>

          {/* Desktop Center Navigation */}
          <div className="hidden lg:flex items-center gap-1 rounded-full px-2 py-1 bg-white/60 dark:bg-white/5 border border-[#E4E0D8]/80 dark:border-white/10 backdrop-blur-md">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3.5 py-1.5 text-sm font-medium text-[#5A606D] hover:text-[#111317] dark:text-slate-300 dark:hover:text-white rounded-full transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2.5 rounded-xl border border-[#E4E0D8] dark:border-white/10 bg-white/80 dark:bg-white/5 text-[#111317] dark:text-slate-200 hover:bg-white dark:hover:bg-white/10 transition-colors"
            >
              {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
            </button>
            <a
              href="https://calendly.com/codeferno/15-minute-discussions"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="rounded-xl bg-[#111317] text-white hover:bg-blue-600 dark:bg-white dark:text-[#090B10] dark:hover:bg-blue-500 dark:hover:text-white font-semibold px-4 py-2 h-10 transition-colors shadow-sm">
                Book a Call
                <ArrowUpRight className="ml-1.5 h-4 w-4" />
              </Button>
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-xl border border-[#E4E0D8] dark:border-white/10 bg-white/80 dark:bg-white/5 text-[#111317] dark:text-slate-200"
            >
              {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="p-2 rounded-xl border border-[#E4E0D8] dark:border-white/10 bg-white/80 dark:bg-white/5 text-[#111317] dark:text-white"
            >
              {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-3 pt-3 border-t border-[#E4E0D8] dark:border-white/10 flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-[#111317] dark:text-slate-200 hover:bg-black/5 dark:hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://calendly.com/codeferno/15-minute-discussions"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1"
            >
              <Button className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold">
                Schedule 15-Min Call
                <ArrowUpRight className="ml-1.5 h-4 w-4" />
              </Button>
            </a>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
