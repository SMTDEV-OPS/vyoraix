"use client";

import { motion } from "framer-motion";
import { HIRING_PROCESS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function HiringProcessFlow() {
  return (
    <div className="mt-16">
      <div className="hidden lg:block">
        <div className="relative flex items-start justify-between gap-4">
          {HIRING_PROCESS.map((step, index) => (
            <div
              key={step.step}
              className="relative flex flex-1 flex-col items-center"
            >
              {index < HIRING_PROCESS.length - 1 && (
                <svg
                  className="absolute left-[calc(50%+40px)] top-10 h-8 w-[calc(100%-80px)]"
                  aria-hidden="true"
                  viewBox="0 0 100 20"
                  preserveAspectRatio="none"
                >
                  <motion.path
                    d="M 0 10 Q 50 0 100 10"
                    fill="none"
                    stroke="url(#hireFlowGrad)"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.2 }}
                  />
                  <defs>
                    <linearGradient
                      id="hireFlowGrad"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#2563EB" />
                      <stop offset="100%" stopColor="#00A3FF" />
                    </linearGradient>
                  </defs>
                </svg>
              )}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative z-10 flex size-20 items-center justify-center rounded-full bg-vyora-blue glow-blue-sm"
              >
                <step.icon className="size-8 text-white" />
              </motion.div>
              <h4 className="mt-5 max-w-[180px] text-center text-base font-semibold text-white">
                {step.title}
              </h4>
              <p className="mt-2 max-w-[200px] text-center text-sm leading-relaxed text-slate-400">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-8 lg:hidden">
        {HIRING_PROCESS.map((step, index) => (
          <motion.div
            key={step.step}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="relative flex gap-5"
          >
            <div className="flex flex-col items-center">
              <div className="flex size-16 shrink-0 items-center justify-center rounded-full bg-vyora-blue glow-blue-sm">
                <step.icon className="size-7 text-white" />
              </div>
              {index < HIRING_PROCESS.length - 1 && (
                <div className="mt-2 h-full w-px bg-gradient-to-b from-vyora-blue to-transparent" />
              )}
            </div>
            <div
              className={cn(
                "pb-4",
                index === HIRING_PROCESS.length - 1 && "pb-0"
              )}
            >
              <h4 className="text-lg font-semibold text-white">{step.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {step.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
