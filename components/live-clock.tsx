"use client";

import { useEffect, useState } from "react";
import { person } from "@/lib/data";

function format(now: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: person.timeZone,
  }).format(now);
}

/** Live-updating local time in Gjilan. Renders a stable placeholder on SSR. */
export function LiveClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="font-mono tabular-nums" suppressHydrationWarning>
      {time ?? "--:--:--"} <span className="text-faint">Gjilan</span>
    </span>
  );
}
