"use client";

import { MotionDiv } from "@/components/motion";
import { SectionHeader } from "@/components/shared/section-header";
import { WHY_VYORA } from "@/lib/constants";

export function WhyVyoraSection() {
  return (
    <section aria-labelledby="why-vyora-heading" className="section-padding relative">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Why Vyora"
          title="The Vyora Advantage"
          description="We don't just handle customer interactions — we transform them into competitive advantages through intelligent operations and relentless quality."
          align="center"
          className="mx-auto"
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_VYORA.map((pillar, index) => (
            <MotionDiv
              key={pillar.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass-card group p-6 text-center transition-shadow hover:glow-blue-sm sm:text-left"
            >
              <div className="mx-auto mb-4 inline-flex rounded-xl bg-vyora-blue/15 p-3 text-vyora-blue-bright transition-colors group-hover:bg-vyora-blue/25 sm:mx-0">
                <pillar.icon className="size-6" />
              </div>
              <h3
                id={index === 0 ? "why-vyora-heading" : undefined}
                className="mb-2 text-lg font-semibold text-white"
              >
                {pillar.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-400">
                {pillar.description}
              </p>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  );
}
