"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import { forwardRef } from "react";

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export const defaultTransition = {
  duration: 0.6,
  ease: [0.22, 1, 0.36, 1] as const,
};

type MotionDivProps = HTMLMotionProps<"div">;

export const MotionDiv = forwardRef<HTMLDivElement, MotionDivProps>(
  function MotionDiv({ transition, ...props }, ref) {
    const prefersReducedMotion = useReducedMotion();

    return (
      <motion.div
        ref={ref}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { ...defaultTransition, ...transition }
        }
        {...props}
      />
    );
  }
);

export function useMotionSafe() {
  return useReducedMotion();
}
