"use client";

import { useEffect, useRef, useState } from "react";

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        obs.disconnect();
        const start = performance.now();
        const duration = 1600;
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / duration);
          setValue(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);

  return (
    <span ref={ref}>
      {value.toLocaleString("fr-FR")}
      {suffix}
    </span>
  );
}

export function StatsCounter({
  stats,
}: {
  stats: readonly { value: number; suffix: string; label: string }[];
}) {
  return (
    <div className="grid grid-cols-2 divide-slate-200 lg:grid-cols-4 lg:divide-x">
      {stats.map((s) => (
        <div key={s.label} className="px-6 py-8 text-center">
          <div className="font-display text-4xl font-extrabold text-brand-800 sm:text-5xl">
            <Counter to={s.value} suffix={s.suffix} />
          </div>
          <div className="mt-2 text-sm font-medium uppercase tracking-wide text-slate-500">
            {s.label}
          </div>
        </div>
      ))}
    </div>
  );
}
