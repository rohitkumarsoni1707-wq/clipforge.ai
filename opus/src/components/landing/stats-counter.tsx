"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "motion/react";

const stats = [
  { value: 10, suffix: "M+", label: "Clips Generated", prefix: "" },
  { value: 50, suffix: "K+", label: "Active Creators", prefix: "" },
  { value: 98, suffix: "%", label: "Caption Accuracy", prefix: "" },
  { value: 4.9, suffix: "★", label: "Average Rating", prefix: "" },
];

function useCountAnimation(from: number, to: number, duration: number): number {
  const [count, setCount] = useState(from);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const startTime = performance.now();
    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
      setCount(from + (to - from) * eased);
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [from, to, duration]);

  return count;
}

function Counter({
  from,
  to,
  duration,
  decimal,
}: {
  from: number;
  to: number;
  duration: number;
  decimal: boolean;
}) {
  const count = useCountAnimation(from, to, duration);
  return <>{decimal ? count.toFixed(1) : Math.round(count)}</>;
}

function AnimatedNumber({
  target,
  suffix,
  prefix,
  duration = 2,
}: {
  target: number;
  suffix: string;
  prefix: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const isDecimal = target % 1 !== 0;

  return (
    <span ref={ref} className="text-4xl sm:text-5xl font-extrabold text-gradient-primary tabular-nums">
      {prefix}
      {isInView ? (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <Counter from={0} to={target} duration={duration} decimal={isDecimal} />
        </motion.span>
      ) : "0"}
      {suffix}
    </span>
  );
}

export function StatsCounter() {
  return (
    <section id="stats" className="py-16 md:py-20 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <AnimatedNumber
                target={stat.value}
                suffix={stat.suffix}
                prefix={stat.prefix}
              />
              <p className="text-text-muted text-sm mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
