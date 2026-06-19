"use client";

import { MotionDiv } from "@/components/motion";
import { CallCenterVisual } from "@/components/graphics/call-center-visual";
import { CapabilityCard } from "@/components/shared/capability-card";
import { CtaButton } from "@/components/shared/cta-button";
import { StatsBar } from "@/components/sections/stats-bar";
import { CAPABILITIES } from "@/lib/constants";

export function HomeSection() {
  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      className="relative min-h-screen"
    >
      <div className="section-padding mx-auto max-w-7xl pt-32">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <MotionDiv
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <p className="eyebrow mb-6">Intelligent Customer Experience</p>
              <h1
                id="home-heading"
                className="font-heading text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
              >
                Where Human Excellence Meets{" "}
                <span className="text-gradient">Intelligent Automation</span>
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-slate-300 sm:text-xl">
                Delivering world-class customer experiences through voice,
                digital, and AI-powered engagement solutions.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <CtaButton href="#contact">Schedule a Consultation</CtaButton>
                <CtaButton href="#contact" variant="secondary">
                  Talk to Our Experts
                </CtaButton>
              </div>
            </MotionDiv>
          </div>

          <MotionDiv
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <CallCenterVisual variant="hero" />
          </MotionDiv>
        </div>

        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mt-16 max-w-4xl text-center"
        >
          <p className="text-lg leading-relaxed text-slate-400">
            Vyora helps businesses scale customer support, sales, retention,
            and AI-driven engagement across every channel. We combine deep
            operational expertise with cutting-edge technology to deliver
            measurable results for enterprise brands worldwide.
          </p>
        </MotionDiv>

        <StatsBar />

        <div className="mt-20">
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10 text-center"
          >
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Core Capabilities
            </h2>
            <p className="mt-3 text-slate-400">
              End-to-end customer experience solutions powered by people and AI
            </p>
          </MotionDiv>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((capability, index) => (
              <CapabilityCard
                key={capability.title}
                {...capability}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
