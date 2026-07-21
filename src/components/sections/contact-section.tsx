"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { MotionDiv } from "@/components/motion";
import { ContactForm } from "@/components/shared/contact-form";
import { SectionHeader } from "@/components/shared/section-header";
import { CONTACT_INFO } from "@/lib/constants";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-padding relative"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Contact Us"
          title="Let's Build Exceptional Customer Experiences Together"
          description="Ready to transform your customer experience operations? Share your requirements and our team will craft a tailored proposal designed for your business goals."
          align="center"
          className="mx-auto"
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-5">
          <MotionDiv
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 lg:col-span-3"
          >
            <h3 id="contact-heading" className="sr-only">
              Contact Form
            </h3>
            <ContactForm />
          </MotionDiv>

          <MotionDiv
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6 lg:col-span-2"
          >
            <div className="glass-card p-6">
              <h3 className="mb-6 text-lg font-semibold text-white">
                Get in Touch
              </h3>
              <ul className="space-y-5">
                <li className="flex items-start gap-4">
                  <div className="rounded-lg bg-vyora-blue/15 p-2.5 text-vyora-blue-bright">
                    <Mail className="size-5" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Email</p>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="font-medium text-white hover:text-vyora-blue-bright"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="rounded-lg bg-vyora-blue/15 p-2.5 text-vyora-blue-bright">
                    <Phone className="size-5" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Phone</p>
                    <a
                      href={`tel:+91${CONTACT_INFO.phone}`}
                      className="font-medium text-white hover:text-vyora-blue-bright"
                    >
                      {CONTACT_INFO.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="rounded-lg bg-vyora-blue/15 p-2.5 text-vyora-blue-bright">
                    <MapPin className="size-5" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Location</p>
                    <p className="font-medium leading-relaxed text-white">
                      {CONTACT_INFO.address}
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="glass-card relative overflow-hidden p-6">
              <div className="absolute inset-0 bg-gradient-to-br from-vyora-blue/10 via-transparent to-vyora-blue-glow/5" />
              <div className="relative">
                <div className="mb-4 flex items-center gap-2">
                  <MapPin className="size-5 text-vyora-blue-bright" />
                  <h3 className="font-semibold text-white">Noida Office</h3>
                </div>
                <div className="relative h-40 overflow-hidden rounded-xl border border-white/10 bg-vyora-navy/50">
                  <svg
                    viewBox="0 0 400 160"
                    className="h-full w-full"
                    aria-hidden="true"
                  >
                    <defs>
                      <pattern
                        id="grid"
                        width="20"
                        height="20"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 20 0 L 0 0 0 20"
                          fill="none"
                          stroke="rgba(255,255,255,0.05)"
                          strokeWidth="1"
                        />
                      </pattern>
                    </defs>
                    <rect width="400" height="160" fill="url(#grid)" />
                    {[...Array(6)].map((_, i) => (
                      <circle
                        key={i}
                        cx={60 + i * 55}
                        cy={80 + Math.sin(i) * 20}
                        r="3"
                        fill="#3B82F6"
                        opacity={0.3 + i * 0.1}
                      />
                    ))}
                    <circle cx="200" cy="80" r="8" fill="#2563EB" />
                    <circle
                      cx="200"
                      cy="80"
                      r="20"
                      fill="none"
                      stroke="#3B82F6"
                      strokeWidth="1"
                      opacity="0.5"
                    />
                    <circle
                      cx="200"
                      cy="80"
                      r="35"
                      fill="none"
                      stroke="#3B82F6"
                      strokeWidth="0.5"
                      opacity="0.3"
                    />
                  </svg>
                </div>
                <p className="mt-4 text-sm text-slate-400">
                  {CONTACT_INFO.address}
                </p>
              </div>
            </div>
          </MotionDiv>
        </div>
      </div>
    </section>
  );
}
