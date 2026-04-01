"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const images = [
  "/images/dish-1.jpg",
  "/images/dish-5.jpg",
  "/images/dish-2.jpg",
  "/images/dish-3.jpg",
  "/images/dish-4.jpg",
];

const HeroImageCycler = React.memo(function HeroImageCycler() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.img
          key={images[index]}
          src={images[index]}
          alt="Plato de Runfla"
          className="absolute inset-0 h-full w-full object-cover"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        />
      </AnimatePresence>
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-base/60" />
    </div>
  );
});

export default HeroImageCycler;
