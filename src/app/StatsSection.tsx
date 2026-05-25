"use client";

import AnimatedCounter from "@/components/AnimatedCounter";

export default function StatsSection() {
  return (
    <section className="py-16 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
        <AnimatedCounter end={190} label="Countries" suffix="+" />
        <AnimatedCounter end={79000} label="Employees" suffix="+" />
        <AnimatedCounter end={1100} label="Retail Stores" suffix="+" />
        <AnimatedCounter end={50} label="Years of Innovation" suffix="+" />
      </div>
    </section>
  );
}
