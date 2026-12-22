"use client";

import { useEffect, useState } from "react";
import { buildTimeMs } from "@/lib/freshness";

export function useUpcomingNow(): number {
  const [nowMs, setNowMs] = useState(buildTimeMs);

  useEffect(() => {
    const tick = () => setNowMs(Date.now());
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return nowMs;
}
