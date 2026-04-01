"use client";

import React from "react";
import { motion } from "framer-motion";

const MarqueeRow = React.memo(function MarqueeRow({ reverse = false }: { reverse?: boolean }) {
  const words = ["Fusion", "Fuego", "Umami", "Texturas", "Especias", "Tradicion", "Reinvencion", "Fermentacion"];
  return (
    <motion.div
      className="flex shrink-0 items-center gap-6 md:gap-10"
      animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
      transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
    >
      {[...words, ...words].map((w, i) => (
        <span
          key={`${w}-${i}`}
          className={`whitespace-nowrap font-[family-name:var(--font-serif)] text-[clamp(4rem,8vw,7rem)] font-black leading-none ${
            i % 2 === 0 ? "text-outline" : "text-cream/[0.06]"
          }`}
        >
          {w}
        </span>
      ))}
    </motion.div>
  );
});

export default function Marquee() {
  return (
    <div className="overflow-hidden py-20 md:py-32">
      <div className="flex gap-6 md:gap-10">
        <MarqueeRow />
        <MarqueeRow />
      </div>
    </div>
  );
}
