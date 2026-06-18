"use client";

import { motion } from "framer-motion";
import { MessageSquare, BarChart3 } from "lucide-react";

export function HeroVisual() {
  const nodes = [
    { cx: 80, cy: 60, r: 6 },
    { cx: 200, cy: 40, r: 5 },
    { cx: 320, cy: 80, r: 7 },
    { cx: 140, cy: 160, r: 5 },
    { cx: 260, cy: 140, r: 6 },
    { cx: 360, cy: 200, r: 5 },
    { cx: 100, cy: 240, r: 6 },
    { cx: 220, cy: 260, r: 5 },
  ];

  const connections = [
    [0, 1],
    [1, 2],
    [0, 3],
    [1, 4],
    [2, 5],
    [3, 4],
    [4, 5],
    [3, 6],
    [4, 7],
    [6, 7],
  ];

  return (
    <div className="relative mx-auto aspect-square w-full max-w-lg lg:max-w-none">
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-vyora-blue/20 via-transparent to-vyora-blue-glow/10" />

      <svg
        viewBox="0 0 400 320"
        className="relative h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#00A3FF" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="waveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#00A3FF" />
          </linearGradient>
        </defs>

        {connections.map(([from, to], i) => (
          <motion.line
            key={`line-${i}`}
            x1={nodes[from].cx}
            y1={nodes[from].cy}
            x2={nodes[to].cx}
            y2={nodes[to].cy}
            stroke="url(#lineGrad)"
            strokeWidth="1.5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.6 }}
            transition={{ duration: 1.5, delay: i * 0.1 }}
          />
        ))}

        {nodes.map((node, i) => (
          <motion.circle
            key={`node-${i}`}
            cx={node.cx}
            cy={node.cy}
            r={node.r}
            fill="#3B82F6"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: [0.4, 1, 0.4] }}
            transition={{
              scale: { duration: 0.5, delay: i * 0.08 },
              opacity: { duration: 3, repeat: Infinity, delay: i * 0.3 },
            }}
          />
        ))}

        <motion.path
          d="M 40 280 Q 80 240, 120 260 T 200 250 T 280 270 T 360 240"
          fill="none"
          stroke="url(#waveGrad)"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 0.5 }}
        />
      </svg>

      <motion.div
        className="glass-card absolute left-4 top-8 flex items-center gap-3 p-3 animate-float"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8 }}
      >
        <div className="rounded-lg bg-vyora-blue/20 p-2">
          <MessageSquare className="size-4 text-vyora-blue-bright" />
        </div>
        <div>
          <p className="text-xs font-medium text-white">Live Chat</p>
          <p className="text-[10px] text-slate-400">Response: 12s</p>
        </div>
      </motion.div>

      <motion.div
        className="glass-card absolute bottom-16 right-4 p-3 animate-float-delayed"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 }}
      >
        <div className="flex items-center gap-2">
          <BarChart3 className="size-4 text-vyora-blue-bright" />
          <div>
            <p className="text-xs font-medium text-white">CSAT Score</p>
            <p className="text-lg font-bold text-vyora-blue-bright">98.2%</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="glass-card absolute bottom-4 left-1/4 p-3 animate-float"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
      >
        <div className="flex items-center gap-2">
          <div className="flex -space-x-1">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="size-6 rounded-full border-2 border-vyora-navy-deep bg-gradient-to-br from-vyora-blue to-vyora-blue-glow"
              />
            ))}
          </div>
          <p className="text-xs text-slate-300">500+ Agents Online</p>
        </div>
      </motion.div>
    </div>
  );
}
