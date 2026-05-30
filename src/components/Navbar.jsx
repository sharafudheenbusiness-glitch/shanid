import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaBolt, FaBars, FaTimes, FaPhoneAlt } from "react-icons/fa";
import { siteConfig, navLinks } from "../data/site";
import { useScrollTo } from "../hooks/useScrollTo";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const scrollTo = useScrollTo();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    scrollTo(href);
    setIsOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-navy-900/95 backdrop-blur-md shadow-lg shadow-navy-950/20 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="flex items-center gap-2 group"
        >
          <div className="w-10 h-10 rounded-xl bg-gold-400 flex items-center justify-center group-hover:scale-105 transition-transform">
            <FaBolt className="text-navy-900 text-lg" />
          </div>
          <div>
            <span className="text-white font-bold text-lg leading-none block">
              {siteConfig.name}
            </span>
            <span className="text-gold-400 text-xs font-medium hidden sm:block">
              Electrician & CCTV
            </span>
          </div>
        </a>

        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-white/80 hover:text-gold-400 font-medium text-sm transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={siteConfig.telUrl}
          className="hidden sm:inline-flex items-center gap-2 bg-gold-400 text-navy-900 px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-gold-500 transition-colors"
        >
          <FaPhoneAlt className="text-xs" />
          Call Now
        </a>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-white p-2 cursor-pointer"
          aria-label="Toggle menu"
        >
          {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-navy-900 border-t border-white/10"
          >
            <ul className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="block text-white text-lg font-medium py-2 hover:text-gold-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-4">
                <a
                  href={siteConfig.telUrl}
                  className="flex items-center justify-center gap-2 bg-gold-400 text-navy-900 px-6 py-3 rounded-xl font-semibold"
                >
                  <FaPhoneAlt />
                  {siteConfig.phone}
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
