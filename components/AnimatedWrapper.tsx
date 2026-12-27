"use client";

import { motion, MotionConfig } from "framer-motion";
import { ReactNode } from "react";

export default function AnimatedWrapper({ children }: { children: ReactNode }) {
  const variants = {
    hidden: { opacity: 0, y: 8 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={variants}
        className="w-full max-w-3xl xl:max-w-4xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-12 pt-20 pb-16 lg:pt-14 lg:pb-20"
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
