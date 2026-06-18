"use client";

import type { LucideIcon } from "lucide-react";
import { MotionDiv } from "@/components/motion";
import { cn } from "@/lib/utils";

interface CapabilityCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  index?: number;
  className?: string;
}

export function CapabilityCard({
  title,
  description,
  icon: Icon,
  index = 0,
  className,
}: CapabilityCardProps) {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.08 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className={cn(
        "glass-card group cursor-default p-6 transition-shadow hover:glow-blue-sm",
        className
      )}
    >
      <div className="mb-4 inline-flex rounded-xl bg-vyora-blue/15 p-3 text-vyora-blue-bright transition-colors group-hover:bg-vyora-blue/25">
        <Icon className="size-6" />
      </div>
      <h3 className="mb-2 text-lg font-semibold text-white">{title}</h3>
      <p className="text-sm leading-relaxed text-slate-400">{description}</p>
    </MotionDiv>
  );
}
