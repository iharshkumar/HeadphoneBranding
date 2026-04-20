"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const TOTAL_FRAMES = 240;

export default function Scrollytelling() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Keep track of the frame index (0 to 239)
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, TOTAL_FRAMES - 1]);

  useEffect(() => {
    // Preload all 240 images
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = [];

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const frameNum = i.toString().padStart(3, "0");
      img.src = `/sony_images-jpg/ezgif-frame-${frameNum}.jpg`;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === TOTAL_FRAMES) {
          setLoaded(true);
        }
      };
      loadedImages.push(img);
    }
    imagesRef.current = loadedImages;
  }, []);

  useEffect(() => {
    if (!loaded || !canvasRef.current || imagesRef.current.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas internal resolution to 1920x1080 (assuming the aspect ratio)
    canvas.width = 1920;
    canvas.height = 1080;

    const render = (index: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const img = imagesRef.current[Math.floor(index)];
      if (img) {
        // Draw the image centered and cover
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.max(hRatio, vRatio);
        const centerShift_x = (canvas.width - img.width * ratio) / 2;
        const centerShift_y = (canvas.height - img.height * ratio) / 2;
        ctx.drawImage(img, 0, 0, img.width, img.height, centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
      }
    };

    // Render initial frame
    render(0);

    // Subscribe to frame changes via Framer Motion
    const unsubscribe = frameIndex.on("change", (latest) => {
      render(latest);
    });

    return () => unsubscribe();
  }, [loaded, frameIndex]);

  // Framer Motion transforms for each narrative section opacity
  // 1. Hero Setup (0-15%)
  const heroOpacity = useTransform(scrollYProgress, [0, 0.1, 0.15, 0.2], [1, 1, 0, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.15], [0, -50]);
  const heroDisplay = useTransform(scrollYProgress, [0, 0.15, 0.2, 1], ["flex", "flex", "none", "none"]);

  // 2. Engineering Reveal (15-40%)
  const engOpacity = useTransform(scrollYProgress, [0.15, 0.2, 0.35, 0.4], [0, 1, 1, 0]);
  const engY = useTransform(scrollYProgress, [0.15, 0.2], [50, 0]);
  const engDisplay = useTransform(scrollYProgress, [0, 0.1, 0.15, 0.4, 0.45, 1], ["none", "none", "flex", "flex", "none", "none"]);

  // 3. Noise Cancelling (40-65%)
  const ncOpacity = useTransform(scrollYProgress, [0.4, 0.45, 0.6, 0.65], [0, 1, 1, 0]);
  const ncY = useTransform(scrollYProgress, [0.4, 0.45], [50, 0]);
  const ncDisplay = useTransform(scrollYProgress, [0, 0.35, 0.4, 0.65, 0.7, 1], ["none", "none", "flex", "flex", "none", "none"]);

  // 4. Sound & Upscaling (65-85%)
  const soundOpacity = useTransform(scrollYProgress, [0.65, 0.7, 0.8, 0.85], [0, 1, 1, 0]);
  const soundY = useTransform(scrollYProgress, [0.65, 0.7], [50, 0]);
  const soundDisplay = useTransform(scrollYProgress, [0, 0.6, 0.65, 0.85, 0.9, 1], ["none", "none", "flex", "flex", "none", "none"]);

  // 5. Reassembly & CTA (85-100%)
  const ctaOpacity = useTransform(scrollYProgress, [0.85, 0.9, 1], [0, 1, 1]);
  const ctaY = useTransform(scrollYProgress, [0.85, 0.9], [50, 0]);
  const ctaDisplay = useTransform(scrollYProgress, [0, 0.8, 0.85, 1], ["none", "none", "flex", "flex"]);

  // Background smooth gradient
  const bgOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 0.8, 1]);

  // Translate Canvas to avoid text overlap (smaller offset and add scale to prevent edge clipping)
  const canvasX = useTransform(
    scrollYProgress,
    [0, 0.15, 0.2, 0.35, 0.45, 0.60, 0.7, 0.8, 0.9, 1],
    ["0%", "0%", "15%", "15%", "-15%", "-15%", "15%", "15%", "0%", "0%"]
  );

  const canvasScale = useTransform(
    scrollYProgress,
    [0, 0.15, 0.2, 0.35, 0.45, 0.60, 0.7, 0.8, 0.9, 1],
    [1, 1, 0.85, 0.85, 0.85, 0.85, 0.85, 0.85, 1, 1]
  );

  return (
    <div ref={containerRef} className="relative w-full h-[500vh] bg-[#050505]">

      {/* Loading Overlay */}
      {!loaded && (
        <div className="fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center pointer-events-none">
          <div className="w-12 h-12 border-2 border-accent-blue/30 border-t-accent-cyan rounded-full animate-spin" />
          <p className="mt-4 text-white/50 text-sm tracking-widest font-mono">LOADING ASSETS</p>
        </div>
      )}

      {/* Sticky Canvas & Story Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">

        {/* Subtle Background Radial Gradient */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(circle at center, #050815 0%, #050505 60%)",
            opacity: bgOpacity
          }}
        />

        {/* The Product Sequence */}
        <motion.canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover z-0 origin-center"
          style={{
            x: canvasX,
            scale: canvasScale,
            WebkitMaskImage: "radial-gradient(ellipse farthest-side at center, black 85%, transparent 100%)",
            maskImage: "radial-gradient(ellipse farthest-side at center, black 85%, transparent 100%)"
          }}
        />

        {/* Text Story Overlays */}
        <div className="absolute inset-0 w-full h-full max-w-[1440px] mx-auto px-6 md:px-16 pointer-events-none z-10 flex">

          {/* 1. Hero Intro (Centered) */}
          <motion.div
            style={{ opacity: heroOpacity, y: heroY, display: heroDisplay }}
            className="absolute inset-x-0 top-1/4 md:top-1/3 flex-col items-center text-center px-4"
          >
            <div className="inline-flex items-center px-3 py-1 mb-6 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
              <span className="flex w-2 h-2 rounded-full bg-green-400 mr-2 animate-pulse"></span>
              <span className="text-xs font-semibold tracking-wider text-white/80 uppercase">In Stock Now</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-4 drop-shadow-2xl bg-gradient-to-br from-white via-neutral-200 to-neutral-600 bg-clip-text text-transparent">
              Sony WH‑1000XM6
            </h1>
            <h2 className="text-2xl md:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-cyan font-medium tracking-tight mb-4">
              Silence, perfected.
            </h2>
            <p className="text-base md:text-xl text-neutral-400 max-w-lg mx-auto font-light leading-relaxed">
              Flagship wireless noise cancelling, re‑engineered for a world that never stops.
            </p>
          </motion.div>

          {/* 2. Engineering Reveal (Left Aligned) */}
          <motion.div
            style={{ opacity: engOpacity, y: engY, display: engDisplay }}
            className="absolute left-6 md:left-16 top-1/3 max-w-md flex-col items-start text-left"
          >
            <div className="text-accent-cyan font-semibold tracking-widest uppercase text-sm mb-4">01 // Engineering</div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 leading-tight bg-gradient-to-br from-white to-neutral-500 bg-clip-text text-transparent">
              Precision-engineered<br />for silence.
            </h2>
            <p className="text-lg text-neutral-400 mb-3 font-light">
              Custom drivers, sealed acoustic chambers, and optimized airflow deliver studio-grade clarity.
            </p>
            <p className="text-lg text-neutral-400 font-light">
              Every component is tuned for balance, power, and comfort—hour after hour.
            </p>
          </motion.div>

          {/* 3. Noise Cancelling (Right Aligned) */}
          <motion.div
            style={{ opacity: ncOpacity, y: ncY, display: ncDisplay }}
            className="absolute right-6 md:right-16 top-1/3 max-w-[28rem] flex-col items-end text-right"
          >
            <div className="text-[#a07cff] font-semibold tracking-widest uppercase text-sm mb-4">02 // Isolation</div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 leading-tight bg-gradient-to-br from-white to-neutral-500 bg-clip-text text-transparent">
              Adaptive noise<br />cancelling, <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a07cff] to-[#7b61ff]">redefined.</span>
            </h2>
            <ul className="space-y-4 text-neutral-400 text-lg font-light text-right">
              <li>Multi-microphone array listens in every direction.</li>
              <li>Real-time noise analysis adjusts to your environment.</li>
              <li>Your music stays pure—planes, trains, and crowds fade away.</li>
            </ul>
          </motion.div>

          {/* 4. Sound & Upscaling (Center-Left) */}
          <motion.div
            style={{ opacity: soundOpacity, y: soundY, display: soundDisplay }}
            className="absolute left-6 md:left-24 top-[40%] max-w-lg flex-col items-start text-left"
          >
            <div className="text-accent-blue font-semibold tracking-widest uppercase text-sm mb-4">03 // Acoustic</div>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent">
              Immersive, <br />lifelike sound.
            </h2>
            <div className="space-y-4">
              <p className="text-lg text-neutral-300 font-light bg-white/[0.03] p-5 rounded-2xl backdrop-blur-xl border border-white/10 shadow-2xl">
                High-performance drivers unlock detail, depth, and texture in every track.
              </p>
              <p className="text-lg text-neutral-300 font-light bg-white/[0.03] p-5 rounded-2xl backdrop-blur-xl border border-white/10 shadow-2xl">
                AI-enhanced upscaling restores clarity to compressed audio, so every note feels alive.
              </p>
            </div>
          </motion.div>

          {/* 5. Reassembly & CTA (Centered Bottom-ish) */}
          <motion.div
            style={{ opacity: ctaOpacity, y: ctaY, display: ctaDisplay }}
            className="absolute inset-x-0 bottom-[15%] md:bottom-[20%] flex-col items-center text-center pointer-events-auto !px-4"
          >
            <h2 className="text-6xl md:text-[6.5rem] leading-[1.05] font-black tracking-tighter mb-8 bg-gradient-to-br from-[#ff0000] to-[#ff5500] bg-clip-text text-transparent drop-shadow-[0_10px_30px_rgba(218,181,143,0.15)]">
              Hear everything.<br />Feel nothing else.
            </h2>
            {/* <p className="text-xl md:text-2xl bg-white backdrop-blur-xl border border-white/10 p-5 rounded-2xl text-[#000] font-medium tracking-wide mb-12 max-w-2xl mx-auto drop-shadow-md">
              Designed for focus, crafted for comfort. Engineered for airports, offices, and everything in between.
            </p> */}

            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <button className="relative group !px-10 !py-5 rounded-full overflow-hidden bg-white text-black font-semibold text-lg hover:scale-105 active:scale-95 transition-all duration-300 shadow-[0_0_40px_rgba(255,255,255,0.2)]">
                <span className="relative z-10 flex items-center gap-2">Experience WH‑1000XM6 <span className="group-hover:translate-x-1 transition-transform">→</span></span>
              </button>
              <button className="text-neutral-400 hover:text-white font-medium text-lg border-b border-transparent hover:border-white transition-all pb-1">
                See full specs
              </button>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
