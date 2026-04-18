"use client";

import { motion } from "framer-motion";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#010101] px-6 py-20">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-10 md:flex-row md:items-end">
        <div>
          <p className="text-3xl font-semibold tracking-tight text-white/90 md:text-4xl">
            SonicWave Pro
          </p>
          <p className="mt-3 max-w-md text-white/60">
            Reserve yours. Premium materials, studio-grade tuning, and a fit
            that disappears on your ears.
          </p>
        </div>
        <motion.a
          href="#top"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-sm font-medium tracking-tight text-[#010101] transition-colors hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Pre-order — $449
        </motion.a>
      </div>
      <p className="mx-auto mt-16 max-w-5xl text-xs text-white/40">
        SonicWave Pro is a fictional product for demonstration purposes.
      </p>
    </footer>
  );
}
