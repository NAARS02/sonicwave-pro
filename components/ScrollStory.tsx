"use client";

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { FRAME_COUNT, frameSrc, preloadFrames } from "@/lib/sequence";

const BG = "#010101";

function drawFrame(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  w: number,
  h: number,
) {
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  if (!iw || !ih) return;
  const scale = Math.min(w / iw, h / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  const dx = (w - dw) / 2;
  const dy = (h - dh) / 2;
  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(img, dx, dy, dw, dh);
}

export function ScrollStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[] | null>(null);
  const lastFrameRef = useRef(-1);
  const rafRef = useRef<number>(0);

  const [loadState, setLoadState] = useState<
    "idle" | "loading" | "ready" | "error"
  >("idle");

  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const line1Opacity = useTransform(
    scrollYProgress,
    [0.02, 0.14, 0.32],
    [0, 1, 0],
  );
  const line1Y = useTransform(scrollYProgress, [0.02, 0.32], ["18%", "8%"]);

  const line2Opacity = useTransform(
    scrollYProgress,
    [0.18, 0.32, 0.52],
    [0, 1, 0],
  );
  const line2Y = useTransform(scrollYProgress, [0.18, 0.52], ["22%", "12%"]);

  const line3Opacity = useTransform(
    scrollYProgress,
    [0.42, 0.58, 0.78],
    [0, 1, 0],
  );
  const line3Y = useTransform(scrollYProgress, [0.42, 0.78], ["26%", "14%"]);

  const line4Opacity = useTransform(
    scrollYProgress,
    [0.68, 0.82, 0.98],
    [0, 1, 0],
  );
  const line4Y = useTransform(scrollYProgress, [0.68, 0.98], ["30%", "16%"]);

  useEffect(() => {
    if (reduceMotion) {
      setLoadState("ready");
      return;
    }
    setLoadState("loading");
    preloadFrames()
      .then((imgs) => {
        imagesRef.current = imgs;
        setLoadState("ready");
      })
      .catch(() => setLoadState("error"));
  }, [reduceMotion]);

  const paint = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    const images = imagesRef.current;
    if (!canvas || !images?.[frameIndex]) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;
    const img = images[frameIndex];
    if (!img.complete || img.naturalWidth === 0) return;
    const dpr = Math.min(window.devicePixelRatio ?? 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.round(rect.width * dpr);
    const h = Math.round(rect.height * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    drawFrame(ctx, img, w, h);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const onResize = () => {
      lastFrameRef.current = -1;
      const p = scrollYProgress.get();
      const idx = Math.min(
        FRAME_COUNT - 1,
        Math.floor(p * FRAME_COUNT),
      );
      paint(idx);
      lastFrameRef.current = idx;
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [paint, reduceMotion, scrollYProgress]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (reduceMotion) return;
    const idx = Math.min(FRAME_COUNT - 1, Math.floor(v * FRAME_COUNT));
    if (idx === lastFrameRef.current) return;
    lastFrameRef.current = idx;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => paint(idx));
  });

  useEffect(() => {
    if (reduceMotion || loadState !== "ready") return;
    const p = scrollYProgress.get();
    const idx = Math.min(FRAME_COUNT - 1, Math.floor(p * FRAME_COUNT));
    lastFrameRef.current = idx;
    paint(idx);
  }, [loadState, paint, reduceMotion, scrollYProgress]);

  return (
    <section
      ref={sectionRef}
      className="relative h-[420vh] bg-[#010101]"
      aria-labelledby="sequence-heading"
    >
      <h2 id="sequence-heading" className="sr-only">
        SonicWave Pro product sequence
      </h2>

      <div className="sticky top-0 flex h-[100dvh] min-h-[600px] w-full items-center justify-center overflow-hidden bg-[#010101]">
        {reduceMotion ? (
          <div className="relative h-[min(90dvh,720px)] w-full max-w-[min(1280px,100vw)]">
            <Image
              src={frameSrc(0)}
              alt="SonicWave Pro headphones, assembled view"
              fill
              className="object-contain"
              sizes="(max-width: 1280px) 100vw, 1280px"
              priority
            />
          </div>
        ) : (
          <>
            <canvas
              ref={canvasRef}
              role="img"
              aria-label="Scroll-driven animation of SonicWave Pro headphones disassembling into components"
              className="h-full w-full max-h-[min(90dvh,720px)] max-w-[min(1280px,100vw)] object-contain [will-change:contents]"
            />
            {loadState === "loading" && (
              <div
                className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#010101]/80"
                aria-live="polite"
                aria-busy="true"
              >
                <span className="text-sm tracking-tight text-white/60">
                  Loading sequence…
                </span>
              </div>
            )}
            {loadState === "error" && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#010101] px-6 text-center">
                <p className="text-sm text-white/60">
                  We couldn’t load the animation frames. Refresh to try again.
                </p>
              </div>
            )}
          </>
        )}

        <div className="pointer-events-none absolute inset-0 flex flex-col">
          <motion.p
            style={{ opacity: line1Opacity, top: line1Y }}
            className="absolute left-1/2 w-[min(90vw,42rem)] -translate-x-1/2 text-center text-3xl font-medium tracking-tight text-white/90 md:text-5xl"
          >
            Sound Redefined
          </motion.p>
          <motion.p
            style={{ opacity: line2Opacity, top: line2Y }}
            className="absolute left-1/2 w-[min(90vw,42rem)] -translate-x-1/2 text-center text-2xl font-medium tracking-tight text-white/90 md:text-4xl"
          >
            SonicWave Pro
          </motion.p>
          <motion.p
            style={{ opacity: line3Opacity, top: line3Y }}
            className="absolute left-1/2 w-[min(90vw,40rem)] -translate-x-1/2 text-center text-base tracking-tight text-white/60 md:text-lg"
          >
            Precision drivers. Adaptive ANC. 40-hour battery.
          </motion.p>
          <motion.p
            style={{ opacity: line4Opacity, top: line4Y }}
            className="absolute left-1/2 w-[min(90vw,40rem)] -translate-x-1/2 text-center text-base tracking-tight text-white/60 md:text-lg"
          >
            Every layer engineered. Nothing left to hide.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
