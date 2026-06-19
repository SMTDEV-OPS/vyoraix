"use client";

import { CallCenterVisual } from "@/components/graphics/call-center-visual";
import { MotionDiv } from "@/components/motion";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { CORE_VALUES, EXPERIENCE_AREAS } from "@/lib/constants";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-padding relative"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="About Us"
          title="Built on Experience. Driven by Excellence."
          description="Vyora was founded on deep operational experience across major industries and global campaigns. Our leadership team brings decades of hands-on expertise in building, scaling, and optimizing customer experience operations for the world's most demanding brands."
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <MotionDiv
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg leading-relaxed text-slate-300">
              From high-volume sales campaigns to complex technical support
              programs, we have delivered results across every facet of
              customer engagement. Our teams have managed operations spanning
              sales, service, retention, lead management, collections, chat,
              email, digital engagement, AI automation, and omnichannel support.
            </p>
            <p className="leading-relaxed text-slate-400">
              This foundation of real-world experience informs everything we do.
              We understand the operational challenges enterprises face because
              we have lived them — and we have built the systems, processes, and
              talent frameworks to overcome them at scale.
            </p>

            <div className="flex flex-wrap gap-2 pt-4">
              {EXPERIENCE_AREAS.map((area) => (
                <Badge
                  key={area}
                  variant="secondary"
                  className="border-white/10 bg-white/5 px-3 py-1 text-slate-300"
                >
                  {area}
                </Badge>
              ))}
            </div>
          </MotionDiv>

          <MotionDiv
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="glass-card p-6">
              <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-vyora-blue-bright">
                Vision
              </h3>
              <p className="text-slate-300">
                To be the global leader in intelligent customer experience,
                setting the standard for how businesses connect with their
                customers through the perfect blend of human expertise and AI
                innovation.
              </p>
            </div>

            <div className="glass-card p-6">
              <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-vyora-blue-bright">
                Mission
              </h3>
              <p className="text-slate-300">
                To empower enterprises with scalable, high-quality customer
                engagement solutions that drive loyalty, revenue, and
                operational excellence across every channel.
              </p>
            </div>

            <div className="glass-card p-6">
              <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-vyora-blue-bright">
                Core Values
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {CORE_VALUES.map((value) => (
                  <div key={value.title}>
                    <h4 className="font-semibold text-white">{value.title}</h4>
                    <p className="mt-1 text-sm text-slate-400">
                      {value.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </MotionDiv>
        </div>

        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <p className="mb-6 text-center text-sm font-semibold uppercase tracking-wider text-vyora-blue-bright">
            Handling Customers at Scale
          </p>
          <CallCenterVisual variant="strip" />
        </MotionDiv>

        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <p className="mb-6 text-center text-sm uppercase tracking-wider text-slate-500">
            Trusted by Enterprise Leaders
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="h-8 w-24 rounded-lg bg-white/5"
                aria-hidden="true"
              />
            ))}
          </div>
        </MotionDiv>
      </div>
    </section>
  );
}
