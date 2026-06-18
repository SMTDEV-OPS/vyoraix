"use client";

import type { LucideIcon } from "lucide-react";
import { MotionDiv } from "@/components/motion";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface ServiceBlockProps {
  title: string;
  items: readonly string[];
  index?: number;
  className?: string;
}

export function ServiceBlock({
  title,
  items,
  index = 0,
  className,
}: ServiceBlockProps) {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.06 }}
      whileHover={{ y: -4 }}
      className={cn("glass-card p-6 transition-shadow hover:glow-blue-sm", className)}
    >
      <h3 className="mb-4 text-lg font-semibold text-white">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <Badge
            key={item}
            variant="secondary"
            className="border-white/10 bg-white/5 text-slate-300 hover:bg-vyora-blue/20 hover:text-white"
          >
            {item}
          </Badge>
        ))}
      </div>
    </MotionDiv>
  );
}

interface IndustryGridProps {
  industries: { name: string; icon: LucideIcon }[];
}

export function IndustryGrid({ industries }: IndustryGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
      {industries.map((industry, index) => (
        <MotionDiv
          key={industry.name}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.04 }}
          whileHover={{ y: -4, scale: 1.03 }}
          className="glass-card flex flex-col items-center gap-3 p-5 text-center transition-shadow hover:glow-blue-sm"
        >
          <div className="rounded-xl bg-vyora-blue/15 p-3 text-vyora-blue-bright">
            <industry.icon className="size-5" />
          </div>
          <span className="text-sm font-medium text-slate-200">
            {industry.name}
          </span>
        </MotionDiv>
      ))}
    </div>
  );
}
