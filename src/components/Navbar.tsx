import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { Link } from "react-router-dom";
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled
          ? theme === "light"
            ? "bg-[#FAF6ED]/90 backdrop-blur-md py-3 shadow-md"
            : "bg-black/80 backdrop-blur-md py-3 shadow-lg"
          : "py-6"
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Logo */}
        <Link to={'/'}>
        
        <div className="flex items-center">
          <h1
            className={`text-2xl font-bold transition-colors duration-300 ${
              theme === "light" ? "text-gray-900" : "text-white"
            }`}
          >
            Code<span className="text-blue-500">Ferno</span>
          </h1>
        </div>
        </Link>

        {/* Desktop: Case Studies + Theme Toggle */}
        <div className="hidden lg:flex items-center space-x-4">
          <Link to={'/case-study'}>
          <Button 
            variant="ghost"
            className={`transition-colors duration-300 ${
              theme === "light"
                ? "text-gray-800 hover:text-gray-100"
                : "text-gray-300 hover:text-white"
            }`}
          >
            Case Studies
          </Button>
          </Link>
          

          <button
            onClick={toggleTheme}
            className={`p-2 rounded-full transition-colors duration-300 ${
              theme === "light"
                ? "bg-gray-200 text-gray-900 hover:bg-gray-300"
                : "bg-gray-700 text-white hover:bg-gray-600"
            }`}
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </div>

        {/* Mobile: Case Studies + Theme Toggle + Menu */}
        <div className="lg:hidden flex items-center space-x-2">
          <Link to={'/case-study'}>
          <Button
            variant="ghost"
            className={`transition-colors duration-300 ${
              theme === "light"
                ? "text-gray-800 hover:text-gray-100"
                : "text-gray-300 hover:text-white"
            }`}
          >
            Case Studies
          </Button></Link>

          <button
            onClick={toggleTheme}
            className={`p-2 rounded-full transition-colors duration-300 ${
              theme === "light"
                ? "bg-gray-200 text-gray-900 hover:bg-gray-300"
                : "bg-gray-700 text-white hover:bg-gray-600"
            }`}
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <button
            className={`transition-colors duration-300 ${
              theme === "light" ? "text-gray-900" : "text-white"
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {/* {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />} */}
          </button>
        </div>
      </div>

      {/* Mobile menu (optional content if needed) */}
      {isMobileMenuOpen && (
        <div
          className={`lg:hidden mt-2 transition-colors duration-300 ${
            theme === "light" ? "bg-[#FAF6ED]/95 text-gray-900" : "bg-black/90 text-white"
          } px-4 py-4 rounded-b-lg shadow-md`}
        >
          {/* Can leave empty or add extra mobile content if needed */}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
