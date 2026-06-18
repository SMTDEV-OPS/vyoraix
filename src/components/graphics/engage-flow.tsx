"use client";

import { motion } from "framer-motion";
import { ENGAGE_FLOW } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function EngageFlow() {
  return (
    <div className="mt-16">
      <div className="hidden lg:block">
        <div className="relative flex items-start justify-between">
          {ENGAGE_FLOW.map((step, index) => (
            <div key={step.step} className="relative flex flex-1 flex-col items-center">
              {index < ENGAGE_FLOW.length - 1 && (
                <svg
                  className="absolute left-[calc(50%+28px)] top-7 h-0.5 w-[calc(100%-56px)]"
                  aria-hidden="true"
                >
                  <motion.line
                    x1="0"
                    y1="1"
                    x2="100%"
                    y2="1"
                    stroke="url(#flowGrad)"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.2 }}
                  />
                  <defs>
                    <linearGradient id="flowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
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
                className="glass-card relative z-10 flex size-14 items-center justify-center rounded-2xl glow-blue-sm"
              >
                <span className="text-lg font-bold text-vyora-blue-bright">
                  {step.step}
                </span>
              </motion.div>
              <h4 className="mt-4 max-w-[140px] text-center text-sm font-semibold text-white">
                {step.title}
              </h4>
              <p className="mt-1 max-w-[140px] text-center text-xs text-slate-400">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-6 lg:hidden">
        {ENGAGE_FLOW.map((step, index) => (
          <motion.div
            key={step.step}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="relative flex gap-4"
          >
            <div className="flex flex-col items-center">
              <div className="glass-card flex size-12 shrink-0 items-center justify-center rounded-xl">
                <span className="font-bold text-vyora-blue-bright">{step.step}</span>
              </div>
              {index < ENGAGE_FLOW.length - 1 && (
                <div className="mt-2 h-full w-px bg-gradient-to-b from-vyora-blue to-transparent" />
              )}
            </div>
            <div className={cn("pb-6", index === ENGAGE_FLOW.length - 1 && "pb-0")}>
              <h4 className="font-semibold text-white">{step.title}</h4>
              <p className="mt-1 text-sm text-slate-400">{step.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
