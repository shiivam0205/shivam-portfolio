import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, Hash, Download, Mail } from "lucide-react";

const sections = ["home", "about", "skills", "projects", "experience", "services", "achievements", "contact"];

const commands = [
  ...sections.map((s) => ({
    label: `Go to ${s.charAt(0).toUpperCase() + s.slice(1)}`,
    icon: Hash,
    action: () => { document.querySelector(`#${s}`)?.scrollIntoView({ behavior: "smooth" }); },
  })),
  {
    label: "Download Resume",
    icon: Download,
    action: () => { const a = document.createElement("a"); a.href = "/resume.pdf"; a.download = "Shivam_Tiwari_Resume.pdf"; a.click(); },
  },
  {
    label: "Send Email",
    icon: Mail,
    action: () => { window.location.href = "mailto:shivam@kryzen.in"; },
  },
];

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export const CommandPalette = ({ open, onClose }: CommandPaletteProps) => {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = commands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery("");
    }
  }, [open]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[300] flex items-start justify-center pt-24 px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          data-testid="command-palette-overlay"
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-lg" />
          <motion.div
            className="relative z-10 w-full max-w-lg glass-card rounded-2xl overflow-hidden"
            style={{ border: "1px solid rgba(0,229,255,0.2)", boxShadow: "0 0 60px rgba(0,229,255,0.1)" }}
            initial={{ scale: 0.9, y: -20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: -20, opacity: 0 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search input */}
            <div className="flex items-center gap-3 p-4 border-b border-white/08">
              <Search size={16} className="text-[#A0AEC0] flex-shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search commands..."
                className="flex-1 bg-transparent text-white text-sm placeholder:text-[#A0AEC0]/60 focus:outline-none"
                data-testid="command-search"
              />
              <button onClick={onClose} className="text-[#A0AEC0] hover:text-white transition-colors" data-testid="command-close">
                <X size={16} />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-64 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="text-center text-sm text-[#A0AEC0] py-6">No commands found</p>
              ) : (
                filtered.map((cmd, i) => {
                  const Icon = cmd.icon;
                  return (
                    <motion.button
                      key={cmd.label}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-white/06 transition-colors group"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                      onClick={() => { cmd.action(); onClose(); }}
                      data-testid={`command-item-${i}`}
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#00E5FF]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#00E5FF]/20 transition-colors">
                        <Icon size={14} className="text-[#00E5FF]" />
                      </div>
                      <span className="text-sm text-[#A0AEC0] group-hover:text-white transition-colors">{cmd.label}</span>
                    </motion.button>
                  );
                })
              )}
            </div>

            <div className="px-4 py-3 border-t border-white/08 flex items-center gap-4">
              <span className="text-xs text-[#A0AEC0]">Press <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white text-xs">Esc</kbd> to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
