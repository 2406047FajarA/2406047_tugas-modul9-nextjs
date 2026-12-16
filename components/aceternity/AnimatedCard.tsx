"use client";

import { motion } from "motion/react";
import React from "react";

export function AnimatedCard({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay }}
      whileHover={{ y: -6, transition: { duration: 0.25, ease: "easeOut" } }}
      whileTap={{ scale: 0.99, transition: { duration: 0.15 } }}
      style={{ willChange: "transform" }}
      className="h-full"
    >
      {children}
    </motion.div>
  );
}