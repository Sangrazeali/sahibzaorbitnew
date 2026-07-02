"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** Live GST clock telemetry strip. Hydration-safe: renders a placeholder until mounted. */
export function TelemetryStrip({
  className,
  invert,
}: {
  className?: string;
  invert?: boolean;
}) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
        timeZone: siteConfig.timezone,
      }).format(new Date());
    setTime(format());
    const id = setInterval(() => setTime(format()), 1000);
    return () => clearInterval(id);
  }, []);

  const dot = (
    <span aria-hidden className={cn("mx-2.5 opacity-50")}>
      ·
    </span>
  );

  return (
    <div
      className={cn(
        "flex flex-wrap items-center font-mono text-[0.68rem] uppercase tracking-[0.16em]",
        invert ? "text-paper/60" : "text-ink-muted",
        className,
      )}
    >
      <span>Dubai</span>
      {dot}
      <span className="tabular-nums" suppressHydrationWarning>
        {time ?? "--:--:--"} GST
      </span>
      {dot}
      <span>
        Systems:{" "}
        <span className={invert ? "text-accent-2" : "text-accent-2-ink"}>
          {siteConfig.telemetry.status}
        </span>
      </span>
      {dot}
      <span>Shipping since {siteConfig.telemetry.shippingSince}</span>
    </div>
  );
}
