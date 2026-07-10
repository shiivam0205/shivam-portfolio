import { useEffect, useRef } from "react";
import { useTrackEvent } from "@workspace/api-client-react";

function getSessionId(): string {
  const key = "st_session";
  let id = sessionStorage.getItem(key);
  if (!id) {
    id = Math.random().toString(36).slice(2) + Date.now().toString(36);
    sessionStorage.setItem(key, id);
  }
  return id;
}

export function useTrackSection(section: string) {
  const { mutate } = useTrackEvent();
  const tracked = useRef(false);

  useEffect(() => {
    if (tracked.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !tracked.current) {
          tracked.current = true;
          mutate({
            data: {
              sessionId: getSessionId(),
              section,
              eventType: "view",
              referrer: document.referrer || null,
            },
          });
        }
      },
      { threshold: 0.3 },
    );
    const el = document.getElementById(section);
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, [section, mutate]);
}

export function usePageView() {
  const { mutate } = useTrackEvent();
  const tracked = useRef(false);

  useEffect(() => {
    if (tracked.current) return;
    tracked.current = true;
    mutate({
      data: {
        sessionId: getSessionId(),
        section: "home",
        eventType: "page_view",
        referrer: document.referrer || null,
      },
    });
  }, [mutate]);
}
