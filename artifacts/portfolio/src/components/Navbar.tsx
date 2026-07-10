import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Download, Menu, X } from "lucide-react";
import { AvailabilityBadge } from "./AvailabilityBadge";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Services", href: "#services" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
}

export const Navbar = ({ isDark, toggleTheme }: NavbarProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        animate={{ height: scrolled ? 60 : 80 }}
        style={{
          background: scrolled ? "rgba(5,8,22,0.85)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.08)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
          {/* Logo */}
          <motion.button
            onClick={() => scrollTo("#home")}
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            data-testid="nav-logo"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00E5FF] to-[#7C3AED] flex items-center justify-center font-bold text-black text-lg">
              ST
            </div>
          </motion.button>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="px-3 py-2 text-sm text-[#A0AEC0] hover:text-white transition-colors duration-200 relative group"
                data-testid={`nav-link-${link.label.toLowerCase()}`}
              >
                {link.label}
                <span className="absolute bottom-1 left-3 right-3 h-px bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <AvailabilityBadge />
            <motion.button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-[#A0AEC0] hover:text-white hover:border-white/30 transition-all duration-200"
              whileHover={{ scale: 1.1 }}
              data-testid="theme-toggle"
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </motion.button>
            <motion.a
              href="/resume.pdf"
              download
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#00E5FF]/50 text-[#00E5FF] text-sm font-medium hover:bg-[#00E5FF]/10 transition-all duration-200"
              whileHover={{ scale: 1.03, boxShadow: "0 0 15px rgba(0,229,255,0.3)" }}
              data-testid="nav-resume"
            >
              <Download size={14} />
              Resume
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden w-9 h-9 flex items-center justify-center text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
            data-testid="mobile-menu-toggle"
          >
            <AnimatePresence mode="wait">
              {mobileOpen ? (
                <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <X size={20} />
                </motion.div>
              ) : (
                <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <Menu size={20} />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-x-0 top-0 z-40 pt-16 pb-6 px-4"
            style={{ background: "rgba(5,8,22,0.97)", backdropFilter: "blur(20px)" }}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex flex-col gap-1 mt-4">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  className="text-left px-4 py-3 text-[#A0AEC0] hover:text-white hover:bg-white/5 rounded-lg transition-all"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  data-testid={`mobile-nav-link-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </motion.button>
              ))}
              <div className="flex items-center gap-3 mt-4 px-4">
                <button onClick={toggleTheme} className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-[#A0AEC0]">
                  {isDark ? <Sun size={16} /> : <Moon size={16} />}
                </button>
                <a href="/resume.pdf" download className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#00E5FF]/50 text-[#00E5FF] text-sm">
                  <Download size={14} /> Resume
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
