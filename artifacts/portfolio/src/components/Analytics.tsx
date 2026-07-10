import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGetAnalyticsStats, useGetSettings, useUpdateSettings } from "@workspace/api-client-react";
import type { SectionStat, DailyStat } from "@workspace/api-client-react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
} from "recharts";
import { X, Eye, Users, TrendingUp, Activity, Globe, Calendar, Briefcase } from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
}

function StatCard({
  icon: Icon,
  label,
  value,
  sub,
  color,
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  sub?: string;
  color: string;
}) {
  return (
    <div className="glass-card p-5 rounded-2xl flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <div className="p-2 rounded-lg" style={{ background: `${color}22` }}>
          <Icon size={16} style={{ color }} />
        </div>
        <span className="text-xs text-[#A0AEC0] uppercase tracking-widest">{label}</span>
      </div>
      <div className="text-3xl font-bold text-white" style={{ fontFamily: "var(--app-font-display)" }}>
        {value}
      </div>
      {sub && <div className="text-xs text-[#A0AEC0]">{sub}</div>}
    </div>
  );
}

const SECTION_COLORS: Record<string, string> = {
  home: "#00E5FF",
  about: "#7C3AED",
  skills: "#00E5FF",
  projects: "#7C3AED",
  experience: "#00E5FF",
  services: "#7C3AED",
  achievements: "#00E5FF",
  contact: "#7C3AED",
};

function getColor(section: string) {
  return SECTION_COLORS[section] ?? "#00E5FF";
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function Analytics({ open, onClose }: Props) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const { data: stats, isLoading, refetch } = useGetAnalyticsStats({
    query: {
      enabled: open,
      refetchInterval: open ? 15000 : false,
    } as Parameters<typeof useGetAnalyticsStats>[0] extends { query?: infer Q } ? Q : never,
  });
  const { data: settings, refetch: refetchSettings } = useGetSettings({
    query: { enabled: open } as Parameters<typeof useGetSettings>[0] extends { query?: infer Q } ? Q : never,
  });
  const { mutate: updateSettings, isPending: updatingSettings } = useUpdateSettings();

  useEffect(() => {
    if (!open) return;
    void refetch();
    void refetchSettings();
  }, [open, refetch, refetchSettings]);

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
          ref={overlayRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4"
          style={{ background: "rgba(5,8,22,0.85)", backdropFilter: "blur(20px)" }}
          onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl"
            style={{
              background: "rgba(15,20,40,0.95)",
              border: "1px solid rgba(0,229,255,0.15)",
              boxShadow: "0 0 60px rgba(0,229,255,0.08), 0 40px 80px rgba(0,0,0,0.6)",
            }}
          >
            {/* Header */}
            <div
              className="sticky top-0 z-10 flex items-center justify-between p-6 border-b"
              style={{
                background: "rgba(15,20,40,0.98)",
                borderColor: "rgba(0,229,255,0.1)",
              }}
            >
              <div>
                <h2
                  className="text-xl font-bold text-white"
                  style={{ fontFamily: "var(--app-font-display)" }}
                >
                  Portfolio Analytics
                </h2>
                <p className="text-xs text-[#A0AEC0] mt-0.5">Real-time visitor insights</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs" style={{ background: "rgba(0,229,255,0.1)", color: "#00E5FF" }}>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] animate-pulse" />
                  Live
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-full hover:bg-white/10 text-[#A0AEC0] hover:text-white transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {isLoading ? (
                <div className="flex items-center justify-center h-64">
                  <div className="w-12 h-12 rounded-full border-2 border-[#00E5FF] border-t-transparent animate-spin" />
                </div>
              ) : stats ? (
                <>
                  {/* Top Stats */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <StatCard
                      icon={Eye}
                      label="Total Views"
                      value={stats.totalViews.toLocaleString()}
                      color="#00E5FF"
                    />
                    <StatCard
                      icon={Users}
                      label="Total Sessions"
                      value={stats.totalSessions.toLocaleString()}
                      color="#7C3AED"
                    />
                    <StatCard
                      icon={TrendingUp}
                      label="Today"
                      value={stats.todayViews.toLocaleString()}
                      sub={`${stats.todaySessions} sessions`}
                      color="#00E5FF"
                    />
                    <StatCard
                      icon={Activity}
                      label="This Week"
                      value={stats.weekViews.toLocaleString()}
                      color="#7C3AED"
                    />
                  </div>

                  {/* Daily Chart */}
                  {stats.dailyStats.length > 0 && (
                    <div className="glass-card p-5 rounded-2xl">
                      <div className="flex items-center gap-2 mb-4">
                        <Calendar size={16} className="text-[#00E5FF]" />
                        <span className="text-sm font-semibold text-white">Daily Views — Last 7 Days</span>
                      </div>
                      <ResponsiveContainer width="100%" height={180}>
                        <BarChart data={stats.dailyStats} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
                          <XAxis
                            dataKey="date"
                            tickFormatter={formatDate}
                            tick={{ fill: "#A0AEC0", fontSize: 11 }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <YAxis
                            tick={{ fill: "#A0AEC0", fontSize: 11 }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <Tooltip
                            cursor={{ fill: "rgba(0,229,255,0.05)" }}
                            contentStyle={{
                              background: "rgba(15,20,40,0.98)",
                              border: "1px solid rgba(0,229,255,0.2)",
                              borderRadius: "12px",
                              color: "#fff",
                              fontSize: "12px",
                            }}
                            labelFormatter={(v: string) => formatDate(v)}
                          />
                          <Bar dataKey="views" radius={[6, 6, 0, 0]}>
                            {stats.dailyStats.map((_: DailyStat, i: number) => (
                              <Cell key={i} fill={i % 2 === 0 ? "#00E5FF" : "#7C3AED"} fillOpacity={0.8} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Section Breakdown */}
                    {stats.topSections.length > 0 && (
                      <div className="glass-card p-5 rounded-2xl">
                        <div className="flex items-center gap-2 mb-4">
                          <Activity size={16} className="text-[#7C3AED]" />
                          <span className="text-sm font-semibold text-white">Top Sections</span>
                        </div>
                        <div className="space-y-3">
                          {stats.topSections.map((s: SectionStat, i: number) => {
                            const maxViews = Math.max(...stats.topSections.map((x: SectionStat) => x.views));
                            const pct = maxViews > 0 ? (s.views / maxViews) * 100 : 0;
                            return (
                              <div key={i}>
                                <div className="flex justify-between text-xs mb-1">
                                  <span className="text-[#E2E8F0] capitalize">{s.section}</span>
                                  <span className="text-[#A0AEC0]">{s.views}</span>
                                </div>
                                <div className="h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.08)" }}>
                                  <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${pct}%` }}
                                    transition={{ duration: 0.8, delay: i * 0.05 }}
                                    className="h-full rounded-full"
                                    style={{ background: getColor(s.section) }}
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Top Referrers */}
                    <div className="glass-card p-5 rounded-2xl">
                      <div className="flex items-center gap-2 mb-4">
                        <Globe size={16} className="text-[#00E5FF]" />
                        <span className="text-sm font-semibold text-white">Top Referrers</span>
                      </div>
                      {stats.topReferrers.length > 0 ? (
                        <div className="space-y-2">
                          {stats.topReferrers.map((ref: string, i: number) => (
                            <div
                              key={i}
                              className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm"
                              style={{ background: "rgba(255,255,255,0.04)" }}
                            >
                              <span
                                className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-black"
                                style={{ background: i % 2 === 0 ? "#00E5FF" : "#7C3AED" }}
                              >
                                {i + 1}
                              </span>
                              <span className="text-[#E2E8F0] truncate">{ref}</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center h-28 text-[#A0AEC0] text-sm">
                          <Globe size={24} className="mb-2 opacity-30" />
                          No referrer data yet
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Availability Toggle */}
                  <div className="glass-card p-5 rounded-2xl">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg" style={{ background: "rgba(0,229,255,0.1)" }}>
                          <Briefcase size={16} style={{ color: "#00E5FF" }} />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">Available for Hire</p>
                          <p className="text-xs text-[#A0AEC0] mt-0.5">
                            {settings?.availableForHire
                              ? "Badge is visible to all visitors"
                              : "Badge is hidden from visitors"}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          updateSettings(
                            { data: { availableForHire: !(settings?.availableForHire ?? true) } },
                            { onSuccess: () => void refetchSettings() },
                          );
                        }}
                        disabled={updatingSettings}
                        className="relative w-12 h-6 rounded-full transition-all duration-300 focus:outline-none disabled:opacity-50"
                        style={{
                          background: settings?.availableForHire
                            ? "linear-gradient(90deg, #00E5FF, #7C3AED)"
                            : "rgba(255,255,255,0.1)",
                        }}
                      >
                        <span
                          className="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all duration-300"
                          style={{ left: settings?.availableForHire ? "calc(100% - 1.375rem)" : "0.125rem" }}
                        />
                      </button>
                    </div>
                  </div>

                  {/* Empty state */}
                  {stats.totalViews === 0 && (
                    <div
                      className="text-center py-8 rounded-2xl"
                      style={{ background: "rgba(0,229,255,0.04)", border: "1px dashed rgba(0,229,255,0.15)" }}
                    >
                      <Activity size={32} className="mx-auto mb-3 text-[#00E5FF] opacity-50" />
                      <p className="text-[#A0AEC0] text-sm">No visits tracked yet.</p>
                      <p className="text-[#A0AEC0] text-xs mt-1">Data will appear as visitors browse your portfolio.</p>
                    </div>
                  )}
                </>
              ) : (
                <div className="flex items-center justify-center h-64 text-[#A0AEC0] text-sm">
                  Could not load analytics data.
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
