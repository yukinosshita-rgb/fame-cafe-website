"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      <Image
        src="/images/hero-warm.png"
        alt="Fa-Me Café ambiance"
        fill
        className="object-cover"
        priority
        quality={90}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-fame-dark/90 via-fame-dark/60 to-fame-dark/40" />

      <div className="relative z-10 px-6 max-w-7xl mx-auto w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Image
              src="/images/logo.png"
              alt="Fa-Me Café logo"
              width={80}
              height={80}
              className="invert brightness-200 mb-8 opacity-80"
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4"
          >
            let&apos;s keep you
            <br />
            <span className="italic text-fame-gold">warm.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-lg sm:text-xl text-white/60 max-w-lg mb-10 leading-relaxed"
          >
            Crafted perfection in every cup. A cozy retreat for coffee lovers,
            dreamers, and everyone in between.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#menu"
              className="rounded-full bg-fame-gold px-10 py-4 text-sm font-semibold tracking-wider text-fame-dark transition-all hover:bg-white hover:shadow-lg text-center"
            >
              View Our Menu
            </a>
            <a
              href="#franchise"
              className="rounded-full border border-white/30 px-10 py-4 text-sm font-semibold tracking-wider text-white transition-all hover:border-fame-gold hover:text-fame-gold text-center"
            >
              Own a Franchise
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs tracking-widest text-white/30">Scroll</span>
          <div className="h-12 w-[1px] bg-gradient-to-b from-white/30 to-transparent" />
        </div>
      </motion.div>
    </section>
  );
}
