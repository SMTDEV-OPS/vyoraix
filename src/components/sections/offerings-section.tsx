"use client";

import { MotionDiv } from "@/components/motion";
import { SectionHeader } from "@/components/shared/section-header";
import { IndustryGrid, ServiceBlock } from "@/components/shared/service-block";
import { INDUSTRIES, OFFERINGS } from "@/lib/constants";

export function OfferingsSection() {
  return (
    <section
      id="offerings"
      aria-labelledby="offerings-heading"
      className="section-padding relative"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Offerings"
          title="Comprehensive Customer Experience Solutions"
          description="From inbound support to AI-powered automation, Vyora delivers end-to-end solutions tailored to your business needs and industry requirements."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {OFFERINGS.map((offering, index) => (
            <ServiceBlock
              key={offering.title}
              title={offering.title}
              items={offering.items}
              index={index}
            />
          ))}
        </div>

        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24"
        >
          <h3
            id="offerings-heading"
            className="mb-4 text-center text-2xl font-bold text-white"
          >
            Industries We Serve
          </h3>
          <p className="mb-10 text-center text-slate-400">
            Deep domain expertise across diverse sectors and verticals
          </p>
          <IndustryGrid industries={INDUSTRIES} />
        </MotionDiv>
      </div>
    </section>
  );
}
