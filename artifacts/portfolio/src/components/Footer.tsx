import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, Mail, Github, Linkedin, Instagram, MessageCircle } from "lucide-react";

const quickLinks = ["Home", "About", "Skills", "Projects", "Experience", "Services", "Contact"];
const socials = [
  { Icon: Linkedin, href: "https://www.linkedin.com/in/tshiivam0205", label: "LinkedIn" },
  { Icon: Github, href: "https://github.com/shiivam0205", label: "GitHub" },
  { Icon: Instagram, href: "https://instagram.com/Velorix.iio", label: "Instagram" },
  { Icon: MessageCircle, href: "https://wa.me/918881632054", label: "WhatsApp" },
  { Icon: Mail, href: "mailto:shivamtiwariiofficiall@gmail.com", label: "Email" },
];

export const Footer = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (label: string) => {
    const el = document.querySelector(`#${label.toLowerCase()}`);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <footer className="relative border-t border-white/08 py-12 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.015]"
          style={{ background: "radial-gradient(ellipse at bottom, #00E5FF 0%, transparent 60%)" }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00E5FF] to-[#7C3AED] flex items-center justify-center font-bold text-black text-lg">ST</div>
                <div>
                  <p className="font-bold text-white" style={{ fontFamily: "var(--app-font-display)" }}>Shivam Tiwari</p>
                  <p className="text-xs text-[#A0AEC0]">Full Stack Developer</p>
                </div>
              </div>
              <p className="text-sm text-[#A0AEC0] leading-relaxed max-w-xs">
                Building digital experiences that grow businesses. Available for freelance projects and collaborations.
              </p>
              <div className="flex gap-2">
                {socials.map(({ Icon, href, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-lg glass-card flex items-center justify-center text-[#A0AEC0] hover:text-white transition-colors"
                    whileHover={{ scale: 1.15 }}
                    data-testid={`footer-social-${label}`}
                  >
                    <Icon size={14} />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <p className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Quick Links</p>
              <div className="grid grid-cols-2 gap-2">
                {quickLinks.map((link) => (
                  <button
                    key={link}
                    onClick={() => scrollToSection(link)}
                    className="text-sm text-[#A0AEC0] hover:text-[#00E5FF] transition-colors text-left"
                    data-testid={`footer-link-${link.toLowerCase()}`}
                  >
                    {link}
                  </button>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <p className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Contact</p>
              <div className="space-y-2">
                <p className="text-sm text-[#A0AEC0]">shivamtiwariiofficiall@gmail.com</p>
                <p className="text-sm text-[#A0AEC0]">+91 XXXXX XXXXX</p>
                <p className="text-sm text-[#A0AEC0]">India</p>
              </div>
              <motion.button
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                className="mt-4 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] text-black text-sm font-semibold"
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(0,229,255,0.3)" }}
                data-testid="footer-cta"
              >
                Hire Me
              </motion.button>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/08 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[#A0AEC0]">© 2025 Shivam Tiwari. All Rights Reserved.</p>
            <p className="text-xs text-[#A0AEC0]">Built with React, TypeScript & Framer Motion</p>
          </div>
        </div>
      </footer>

      {/* Back to top button */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            className="fixed bottom-8 right-8 z-40 w-11 h-11 rounded-full flex items-center justify-center text-black"
            style={{ background: "linear-gradient(135deg, #00E5FF, #7C3AED)", boxShadow: "0 0 20px rgba(0,229,255,0.4)" }}
            initial={{ opacity: 0, scale: 0, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            data-testid="back-to-top"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};
