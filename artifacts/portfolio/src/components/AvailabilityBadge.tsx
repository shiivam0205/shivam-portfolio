import { motion, AnimatePresence } from "framer-motion";
import { useGetSettings } from "@workspace/api-client-react";

export function AvailabilityBadge({ className = "" }: { className?: string }) {
  const { data } = useGetSettings({
    query: { refetchInterval: 30000 } as Parameters<typeof useGetSettings>[0] extends { query?: infer Q } ? Q : never,
  });

  return (
    <AnimatePresence>
      {data?.availableForHire && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.4 }}
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold ${className}`}
          style={{
            background: "rgba(0,229,255,0.08)",
            border: "1px solid rgba(0,229,255,0.25)",
            color: "#00E5FF",
          }}
        >
          <span className="relative flex h-2 w-2">
            <span
              className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60"
              style={{ background: "#00E5FF" }}
            />
            <span
              className="relative inline-flex rounded-full h-2 w-2"
              style={{ background: "#00E5FF" }}
            />
          </span>
          Available for hire
        </motion.div>
      )}
    </AnimatePresence>
  );
}
