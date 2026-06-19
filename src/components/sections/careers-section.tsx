"use client";

import { MotionDiv } from "@/components/motion";
import { HiringProcessFlow } from "@/components/graphics/hiring-process-flow";
import { SectionHeader } from "@/components/shared/section-header";
import { CtaButton } from "@/components/shared/cta-button";

export function CareersSection() {
  return (
    <section
      id="careers"
      aria-labelledby="careers-heading"
      className="section-padding relative"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Careers"
          title="Join Vyora — Build Exceptional Customer Experiences"
          align="center"
          className="mx-auto"
        />

        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mt-8 max-w-3xl text-center"
        >
          <h3
            id="careers-heading"
            className="text-xl font-semibold text-vyora-blue-bright sm:text-2xl"
          >
            Our Hiring Process
          </h3>
          <p className="mt-5 text-lg leading-relaxed text-slate-300">
            Vyora follows a rigorous 4-level screening process to identify the
            best talent across Delhi NCR and surrounding urban centers. Our Delhi
            base gives us access to a large, educated workforce pool — supporting
            high-quality voice, non-voice, and digital customer experience
            operations.
          </p>
        </MotionDiv>

        <HiringProcessFlow />

        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <CtaButton href="#contact">Apply Now</CtaButton>
        </MotionDiv>
      </div>
    </section>
  );
}
