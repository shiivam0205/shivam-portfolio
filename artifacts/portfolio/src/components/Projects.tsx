import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, X, Tag } from "lucide-react";

const filters = ["All", "Web Dev", "Design", "Healthcare", "SaaS"];

const projects = [
  {
    title: "Healing Hub",
    category: "Healthcare",
    desc: "A comprehensive healthcare patient management platform with appointment scheduling, EHR, and telehealth capabilities.",
    longDesc: "Healing Hub is a full-featured patient management platform designed for modern clinics. It integrates appointment booking, electronic health records (EHR), billing management, and a telehealth module — all in one seamless interface.",
    tags: ["React", "Node.js", "MongoDB", "Firebase"],
    gradient: "from-[#00E5FF]/30 to-[#22C55E]/20",
    accentColor: "#00E5FF",
    live: "#",
    github: "#",
    filter: "Healthcare",
  },
  {
    title: "BizLaunch Pro",
    category: "Web Dev",
    desc: "All-in-one business landing page platform with CMS, lead capture forms, and analytics for small businesses.",
    longDesc: "BizLaunch Pro empowers small businesses to go online fast. It features a drag-friendly CMS, SEO-optimized templates, built-in lead capture, Google Analytics integration, and a dashboard for tracking conversions — all without any coding knowledge required.",
    tags: ["Next.js", "Tailwind CSS", "Firebase", "Admin Portal"],
    gradient: "from-[#7C3AED]/30 to-[#00E5FF]/20",
    accentColor: "#7C3AED",
    live: "#",
    github: "#",
    filter: "Web Dev",
  },
  {
    title: "Kryzen Fashion",
    category: "SaaS",
    desc: "Premium fashion brand e-commerce platform with curated collections, seamless checkout, and brand storytelling.",
    longDesc: "Kryzen is a premium fashion brand e-commerce experience built with cutting-edge web tech. Features include curated product collections, a smooth checkout flow, size guides, wishlists, and an immersive brand story section.",
    tags: ["React", "Stripe", "Firebase", "Framer Motion"],
    gradient: "from-[#F59E0B]/30 to-[#EF4444]/20",
    accentColor: "#F59E0B",
    live: "#",
    github: "#",
    filter: "SaaS",
  },
  {
    title: "Hospital HIS",
    category: "Healthcare",
    desc: "Enterprise Hospital Information System implementation covering patient flow, billing, pharmacy, and lab management.",
    longDesc: "A large-scale Hospital Information System covering patient admissions, OPD/IPD management, pharmacy integration, lab reports, and billing. Built for scalability and HIPAA-compliant data handling.",
    tags: ["React", "Express", "PostgreSQL", "REST API"],
    gradient: "from-[#22C55E]/30 to-[#00E5FF]/20",
    accentColor: "#22C55E",
    live: "#",
    github: "#",
    filter: "Healthcare",
  },
  {
    title: "AI Business Solutions",
    category: "SaaS",
    desc: "AI-powered business automation dashboard that streamlines workflows, generates reports, and delivers intelligent insights.",
    longDesc: "An intelligent business automation dashboard powered by AI. Users can automate repetitive workflows, generate natural language reports, get predictive analytics, and integrate with their existing CRM and project tools.",
    tags: ["React", "OpenAI API", "Node.js", "LangChain"],
    gradient: "from-[#7C3AED]/30 to-[#EF4444]/20",
    accentColor: "#7C3AED",
    live: "#",
    github: "#",
    filter: "SaaS",
  },
  {
    title: "Portfolio Collection",
    category: "Design",
    desc: "A curated collection of award-worthy portfolio websites designed and developed for clients across industries.",
    longDesc: "A showcase of premium portfolio websites crafted for professionals, studios, and creative agencies. Each project emphasizes unique visual identity, smooth animations, and conversion-optimized layouts.",
    tags: ["Next.js", "Framer Motion", "Tailwind CSS", "GSAP"],
    gradient: "from-[#EF4444]/30 to-[#7C3AED]/20",
    accentColor: "#EF4444",
    live: "#",
    github: "#",
    filter: "Design",
  },
];

interface Project {
  title: string;
  category: string;
  desc: string;
  longDesc: string;
  tags: string[];
  gradient: string;
  accentColor: string;
  live: string;
  github: string;
  filter: string;
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[200] flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />
        <motion.div
          className="relative z-10 w-full max-w-xl glass-card rounded-3xl p-8 overflow-hidden"
          style={{ border: `1px solid ${project.accentColor}30` }}
          initial={{ scale: 0.85, opacity: 0, y: 40 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.85, opacity: 0, y: 40 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close */}
          <button onClick={onClose} className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors" data-testid="modal-close">
            <X size={16} className="text-white" />
          </button>

          {/* Preview */}
          <div className={`w-full h-40 rounded-xl bg-gradient-to-br ${project.gradient} mb-6 flex items-center justify-center`}
            style={{ border: `1px solid ${project.accentColor}20` }}>
            <span className="text-4xl font-bold text-gradient" style={{ fontFamily: "var(--app-font-display)" }}>
              {project.title.charAt(0)}
            </span>
          </div>

          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs px-2.5 py-1 rounded-full" style={{ background: `${project.accentColor}20`, color: project.accentColor }}>
              {project.category}
            </span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "var(--app-font-display)" }}>{project.title}</h3>
          <p className="text-[#A0AEC0] text-sm leading-relaxed mb-6">{project.longDesc}</p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span key={tag} className="text-xs px-3 py-1 rounded-full bg-white/5 text-[#A0AEC0] border border-white/10">{tag}</span>
            ))}
          </div>

          <div className="flex gap-3">
            <motion.a href={project.live} target="_blank" rel="noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-black"
              style={{ background: `linear-gradient(135deg, ${project.accentColor}, ${project.accentColor}90)` }}
              whileHover={{ scale: 1.05 }} data-testid="modal-live-link">
              <ExternalLink size={14} /> Live Demo
            </motion.a>
            <motion.a href={project.github} target="_blank" rel="noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white border border-white/15 hover:bg-white/5 transition-colors"
              whileHover={{ scale: 1.05 }} data-testid="modal-github-link">
              <Github size={14} /> GitHub
            </motion.a>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered = activeFilter === "All" ? projects : projects.filter((p) => p.filter === activeFilter);

  return (
    <section id="projects" ref={sectionRef} className="py-24 relative">
      <div className="absolute right-0 bottom-1/4 w-96 h-96 rounded-full opacity-[0.04]"
        style={{ background: "radial-gradient(circle, #00E5FF 0%, transparent 70%)", filter: "blur(80px)" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <p className="text-[#00E5FF] text-sm font-medium tracking-widest uppercase mb-3">Portfolio</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-white" style={{ fontFamily: "var(--app-font-display)" }}>Featured Projects</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] rounded-full mx-auto mt-4" />
        </motion.div>

        {/* Filters */}
        <motion.div className="flex flex-wrap justify-center gap-2 mb-10" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.2 }}>
          {filters.map((f) => (
            <button key={f} onClick={() => setActiveFilter(f)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${activeFilter === f ? "bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] text-black" : "glass-card text-[#A0AEC0] hover:text-white border border-white/10"}`}
              data-testid={`project-filter-${f}`}>
              {f}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group glass-card rounded-2xl overflow-hidden cursor-pointer"
                style={{ border: "1px solid rgba(255,255,255,0.08)" }}
                whileHover={{ y: -6, boxShadow: `0 20px 60px ${project.accentColor}20` }}
                onClick={() => setSelectedProject(project)}
                data-testid={`project-card-${project.title}`}
              >
                {/* Image area */}
                <div className={`relative h-44 bg-gradient-to-br ${project.gradient} overflow-hidden`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-6xl font-bold opacity-20 text-white" style={{ fontFamily: "var(--app-font-display)" }}>
                      {project.title.charAt(0)}
                    </span>
                  </div>
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                      <ExternalLink size={16} className="text-white" />
                    </div>
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                      <Github size={16} className="text-white" />
                    </div>
                  </div>
                  <span className="absolute top-3 right-3 text-xs px-2.5 py-1 rounded-full" style={{ background: `${project.accentColor}30`, color: project.accentColor }}>
                    {project.category}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-bold text-white mb-2" style={{ fontFamily: "var(--app-font-display)" }}>{project.title}</h3>
                  <p className="text-sm text-[#A0AEC0] leading-relaxed mb-4 line-clamp-2">{project.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="text-xs px-2 py-0.5 rounded bg-white/5 text-[#A0AEC0] border border-white/08">{tag}</span>
                    ))}
                    {project.tags.length > 3 && <span className="text-xs px-2 py-0.5 rounded bg-white/5 text-[#A0AEC0]">+{project.tags.length - 3}</span>}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Modal */}
      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </section>
  );
};
