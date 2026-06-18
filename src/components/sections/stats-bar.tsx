"use client";

import { MotionDiv } from "@/components/motion";
import { HERO_STATS } from "@/lib/constants";

export function StatsBar() {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mt-16"
    >
      <div className="glass-card grid grid-cols-2 gap-6 p-6 sm:grid-cols-4 sm:gap-4 sm:p-8">
        {HERO_STATS.map((stat, index) => (
          <MotionDiv
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="flex flex-col items-center gap-3 text-center sm:items-start sm:text-left"
          >
            <div className="rounded-xl bg-vyora-blue/15 p-2.5 text-vyora-blue-bright">
              <stat.icon className="size-5" />
            </div>
            <span className="text-sm font-semibold text-white sm:text-base">
              {stat.label}
            </span>
          </MotionDiv>
        ))}
      </div>
    </MotionDiv>
  );
}
