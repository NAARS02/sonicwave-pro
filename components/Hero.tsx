"use client";

import { motion } from "framer-motion";

export function Hero() {
  return (
    <header className="relative flex min-h-[100dvh] flex-col items-center justify-center px-6 pb-24 pt-20 text-center">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-3xl"
      >
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-white/50">
          New
        </p>
        <h1 className="text-5xl font-semibold tracking-tight text-white/90 md:text-7xl md:leading-[1.05]">
          SonicWave Pro
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-white/60 md:text-lg">
          Wireless headphones built for detail you can feel. Scroll to watch
          the architecture come apart—then come back together.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="absolute bottom-10 flex flex-col items-center gap-2 text-white/50"
        aria-hidden
      >
        <span className="text-xs font-medium uppercase tracking-[0.2em]">
          Scroll to Explore
        </span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          className="inline-block h-8 w-px bg-gradient-to-b from-white/40 to-transparent"
        />
      </motion.div>
    </header>
  );
}
