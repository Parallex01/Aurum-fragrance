"use client";

import { motion } from "framer-motion";

/** Opacity-only on purpose: transforms on an ancestor would break GSAP pinning. */
export default function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}
