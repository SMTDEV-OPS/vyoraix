"use client";

import { MotionDiv } from "@/components/motion";
import { EngageFlow } from "@/components/graphics/engage-flow";
import { SectionHeader } from "@/components/shared/section-header";
import { CHANNELS } from "@/lib/constants";

export function EngageSection() {
  return (
    <section
      id="engage"
      aria-labelledby="engage-heading"
      className="section-padding relative"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Engage"
          title="Engage Customers Across Every Channel"
          description="Modern customers expect fast, easy, and convenient communication. Vyora delivers seamless omnichannel engagement that meets your customers wherever they are — with the right mix of human expertise and intelligent automation."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CHANNELS.map((channel, index) => (
            <MotionDiv
              key={channel.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="glass-card group p-6 transition-shadow hover:glow-blue-sm"
            >
              <div className="mb-4 inline-flex rounded-xl bg-vyora-blue/15 p-3 text-vyora-blue-bright transition-all group-hover:glow-blue-sm group-hover:bg-vyora-blue/25">
                <channel.icon className="size-6" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">
                {channel.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-400">
                {channel.description}
              </p>
            </MotionDiv>
          ))}
        </div>

        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3
            id="engage-heading"
            className="mt-20 text-center text-xl font-semibold text-white"
          >
            Our Engagement Workflow
          </h3>
          <p className="mt-2 text-center text-slate-400">
            A seamless journey from inquiry to resolution and continuous
            optimization
          </p>
          <EngageFlow />
        </MotionDiv>
      </div>
    </section>
  );
}
