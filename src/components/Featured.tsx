"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Featured() {
  return (
    <section className="py-20 bg-fame-dark overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl"
          >
            <Image
              src="/images/pasta.png"
              alt="Fa-Me Café signature pasta"
              fill
              className="object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center"
          >
            <Image
              src="/images/logo.png"
              alt=""
              width={50}
              height={50}
              className="invert brightness-200 mx-auto mb-4 opacity-20"
            />
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-white mb-4 italic">
              More Than
              <br />
              Just Coffee
            </h2>
            <div className="h-[1px] w-16 bg-fame-gold/40 mx-auto mb-4" />
            <p className="text-white/50 text-sm leading-relaxed max-w-xs mx-auto">
              From our signature Creamy Shrimp Pasta to freshly baked croissants
              and rich brownies — Fa-Me Café is a full culinary experience.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl"
          >
            <Image
              src="/images/food-spread.png"
              alt="Fa-Me Café food and drinks spread"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
