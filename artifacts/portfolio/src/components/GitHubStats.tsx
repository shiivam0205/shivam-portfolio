import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Star, GitFork, Users, BookOpen, Github } from "lucide-react";

interface GitHubData {
  username: string;
  name: string | null;
  avatar: string;
  bio: string | null;
  followers: number;
  following: number;
  publicRepos: number;
  totalStars: number;
}

export const GitHubStats = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  const { data, isLoading, isError } = useQuery<GitHubData>({
    queryKey: ["github-stats"],
    queryFn: async () => {
      const res = await fetch("/api/github/stats");
      if (!res.ok) throw new Error("Failed to fetch");
      return res.json();
    },
    staleTime: 1000 * 60 * 10,
    retry: 1,
  });

  if (isError) return null;

  return (
    <div ref={sectionRef} className="mt-16">
      {/* Header */}
      <motion.div
        className="flex items-center gap-3 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
          <Github size={20} className="text-white" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-white" style={{ fontFamily: "var(--app-font-display)" }}>
            GitHub Activity
          </h3>
          <p className="text-xs text-[#A0AEC0]">Live data · github.com/shiivam0205</p>
        </div>
      </motion.div>

      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="glass-card rounded-xl p-4 animate-pulse h-20" />
          ))}
        </div>
      ) : data ? (
        <>
          {/* Stats row */}
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {[
              { icon: BookOpen, label: "Repositories", value: data.publicRepos, color: "#00E5FF" },
              { icon: Star, label: "Total Stars", value: data.totalStars, color: "#F59E0B" },
              { icon: Users, label: "Followers", value: data.followers, color: "#7C3AED" },
              { icon: GitFork, label: "Following", value: data.following, color: "#22C55E" },
            ].map(({ icon: Icon, label, value, color }, i) => (
              <motion.div
                key={label}
                className="glass-card rounded-xl p-4 flex flex-col items-center text-center"
                style={{ border: `1px solid ${color}20` }}
                whileHover={{ scale: 1.04, boxShadow: `0 0 20px ${color}20`, borderColor: `${color}40` }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.15 + i * 0.08 }}
              >
                <Icon size={18} style={{ color }} className="mb-2" />
                <div className="text-xl font-bold text-white" style={{ fontFamily: "var(--app-font-display)" }}>
                  {value}
                </div>
                <div className="text-xs text-[#A0AEC0] mt-0.5">{label}</div>
              </motion.div>
            ))}
          </motion.div>

        </>
      ) : null}
    </div>
  );
};
