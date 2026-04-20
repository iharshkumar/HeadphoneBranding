"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(true);
  const [opacity, setOpacity] = useState(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    // Reveal navbar gently after scrolling past 50px
    if (latest > 50) {
      setHidden(false);
      setOpacity(Math.min((latest - 50) / 100, 1));
    } else {
      setOpacity(0);
      setHidden(true);
    }
  });

  return (
    <motion.nav
      className="fixed top-0 inset-x-0 h-14 z-50 flex items-center justify-between px-6 md:px-12 pointer-events-auto"
      style={{
        backgroundColor: `rgba(5, 5, 5, ${opacity * 0.75})`,
        backdropFilter: `blur(${opacity * 12}px)`,
        WebkitBackdropFilter: `blur(${opacity * 12}px)`,
        borderBottom: `1px solid rgba(255, 255, 255, ${opacity * 0.05})`,
        opacity: opacity > 0 ? 1 : 0,
        pointerEvents: hidden ? "none" : "auto",
      }}
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: hidden ? -20 : 0, opacity: opacity }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {/* Left: Logo */}
      <div className="flex-1 flex items-center">
        <Link href="/" className="text-white font-medium tracking-wide text-sm hover:opacity-80 transition-opacity">
          WH‑1000XM6
        </Link>
      </div>

      {/* Center: Links */}
      <div className="hidden md:flex flex-1 items-center justify-center space-x-8">
        {["Overview", "Technology", "Noise Cancelling", "Specs", "Buy"].map((item) => (
          <Link
            key={item}
            href={`#${item.toLowerCase().replace(" ", "-")}`}
            className="text-white/60 hover:text-white/100 text-xs tracking-wide transition-colors"
          >
            {item}
          </Link>
        ))}
      </div>

      {/* Right: CTA */}
      <div className="flex-1 flex items-center justify-end">
        <button className="relative group px-4 py-1.5 rounded-full overflow-hidden">
          <span className="absolute inset-0 w-full h-full gradient-border rounded-full border border-white/20 group-hover:border-accent-cyan/50 transition-colors" />
          <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-accent-blue/10 to-accent-cyan/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          <span className="relative text-xs text-white font-medium tracking-wide z-10 group-hover:drop-shadow-[0_0_8px_rgba(0,214,255,0.5)] transition-all">
            Experience WH‑1000XM6
          </span>
        </button>
      </div>
    </motion.nav>
  );
}
