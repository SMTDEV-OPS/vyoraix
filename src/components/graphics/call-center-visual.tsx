"use client";

import { motion } from "framer-motion";
import { Headphones, MessageSquare, Phone, Users } from "lucide-react";
import { cn } from "@/lib/utils";

interface CallCenterVisualProps {
  variant?: "hero" | "strip";
}

export function CallCenterVisual({ variant = "hero" }: CallCenterVisualProps) {
  const isHero = variant === "hero";

  return (
    <div
      className={cn(
        "relative w-full",
        isHero ? "mx-auto aspect-[4/3] max-w-lg lg:max-w-none" : "h-48 sm:h-56"
      )}
    >
      <div
        className={cn(
          "absolute inset-0 rounded-3xl bg-gradient-to-br from-vyora-blue/20 via-transparent to-vyora-blue-glow/10",
          !isHero && "rounded-2xl"
        )}
      />

      <svg
        viewBox="0 0 480 360"
        className="relative h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="deskGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e3a5f" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#0b1120" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="screenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#00A3FF" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        {/* Desk row */}
        <rect x="40" y="220" width="400" height="8" rx="4" fill="url(#deskGrad)" opacity="0.6" />

        {/* Agent 1 */}
        <g>
          <circle cx="100" cy="175" r="22" fill="#3B82F6" opacity="0.2" />
          <circle cx="100" cy="168" r="14" fill="#94A3B8" />
          <path d="M 88 175 Q 100 195 112 175" fill="#64748B" />
          <ellipse cx="100" cy="200" rx="18" ry="12" fill="#475569" />
          <path d="M 92 162 Q 88 155 95 152" stroke="#3B82F6" strokeWidth="2" fill="none" />
          <path d="M 108 162 Q 112 155 105 152" stroke="#3B82F6" strokeWidth="2" fill="none" />
          <rect x="70" y="210" width="60" height="40" rx="4" fill="url(#screenGrad)" stroke="#3B82F6" strokeWidth="1" opacity="0.8" />
          <motion.circle
            cx="100"
            cy="225"
            r="3"
            fill="#22C55E"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </g>

        {/* Agent 2 (center, active call) */}
        <g>
          <circle cx="240" cy="170" r="26" fill="#2563EB" opacity="0.25" />
          <circle cx="240" cy="162" r="16" fill="#CBD5E1" />
          <path d="M 224 172 Q 240 198 256 172" fill="#64748B" />
          <ellipse cx="240" cy="198" rx="20" ry="14" fill="#3B82F6" opacity="0.4" />
          <path d="M 228 155 L 220 140" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
          <path d="M 252 155 L 260 140" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
          <rect x="205" y="205" width="70" height="48" rx="4" fill="url(#screenGrad)" stroke="#3B82F6" strokeWidth="1.5" />
          <motion.path
            d="M 215 230 Q 225 220 235 230 T 255 230"
            fill="none"
            stroke="#00A3FF"
            strokeWidth="2"
            animate={{ d: ["M 215 230 Q 225 220 235 230 T 255 230", "M 215 230 Q 225 240 235 230 T 255 230", "M 215 230 Q 225 220 235 230 T 255 230"] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </g>

        {/* Agent 3 */}
        <g>
          <circle cx="380" cy="175" r="22" fill="#3B82F6" opacity="0.2" />
          <circle cx="380" cy="168" r="14" fill="#94A3B8" />
          <path d="M 368 175 Q 380 195 392 175" fill="#64748B" />
          <ellipse cx="380" cy="200" rx="18" ry="12" fill="#475569" />
          <rect x="350" y="210" width="60" height="40" rx="4" fill="url(#screenGrad)" stroke="#3B82F6" strokeWidth="1" opacity="0.8" />
        </g>

        {/* Connection lines to customers */}
        <motion.path
          d="M 240 140 Q 240 80 120 60"
          fill="none"
          stroke="url(#lineGradCC)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.6 }}
          transition={{ duration: 2 }}
        />
        <motion.path
          d="M 240 140 Q 240 80 360 55"
          fill="none"
          stroke="url(#lineGradCC)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.6 }}
          transition={{ duration: 2, delay: 0.3 }}
        />
        <defs>
          <linearGradient id="lineGradCC" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#00A3FF" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        {/* Customer nodes */}
        <circle cx="120" cy="55" r="20" fill="#2563EB" opacity="0.15" stroke="#3B82F6" strokeWidth="1" />
        <circle cx="360" cy="50" r="20" fill="#2563EB" opacity="0.15" stroke="#3B82F6" strokeWidth="1" />
      </svg>

      {isHero && (
        <>
          <motion.div
            className="glass-card absolute left-2 top-4 flex items-center gap-2 p-2.5 animate-float sm:left-4"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Headphones className="size-4 text-vyora-blue-bright" />
            <div>
              <p className="text-[10px] font-medium text-white">Live Calls</p>
              <p className="text-xs font-bold text-vyora-blue-bright">142 Active</p>
            </div>
          </motion.div>

          <motion.div
            className="glass-card absolute bottom-8 right-2 p-2.5 animate-float-delayed sm:right-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <div className="flex items-center gap-2">
              <Users className="size-4 text-vyora-blue-bright" />
              <div>
                <p className="text-[10px] text-slate-400">Agents Online</p>
                <p className="text-sm font-bold text-white">48</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="glass-card absolute right-1/4 top-1/3 p-2 animate-float"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <MessageSquare className="size-4 text-vyora-blue-bright" />
          </motion.div>
        </>
      )}

      {!isHero && (
        <div className="absolute bottom-3 left-4 flex items-center gap-2">
          <Phone className="size-4 text-vyora-blue-bright" />
          <span className="text-xs font-medium text-slate-300">
            Handling Customers at Scale
          </span>
        </div>
      )}
    </div>
  );
}
