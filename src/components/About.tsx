"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Wifi, BookOpen, Guitar, Clock } from "lucide-react";

const features = [
  { icon: Wifi, label: "Free WiFi" },
  { icon: BookOpen, label: "Books Available" },
  { icon: Guitar, label: "Guitar Corner" },
  { icon: Clock, label: "Open 'til 2AM" },
];

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-fame-warm">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm tracking-[0.3em] uppercase text-fame-gold mb-4">
              Our Story
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-fame-dark mb-8 leading-tight">
              A Cozy Retreat
              <br />
              <span className="italic text-fame-brown">in Every Cup</span>
            </h2>
            <div className="space-y-5 text-fame-dark/70 leading-relaxed text-lg">
              <p>
                Nestled in the heart of Caloocan, Fa-Me Café is more than just a
                coffee shop — it&apos;s a sanctuary. A place where the aroma of
                freshly brewed coffee meets the quiet hum of good conversation.
              </p>
              <p>
                From our signature Spanish Lattes to artisan pastries and hearty
                pasta, every item on our menu is crafted with intention. Whether
                you&apos;re a student pulling a late-night study session, a
                remote worker finding your flow, or friends sharing stories —
                there&apos;s always a seat for you.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {features.map((f, i) => (
                <motion.div
                  key={f.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="flex flex-col items-center gap-2 bg-fame-cream rounded-xl p-4"
                >
                  <f.icon size={22} className="text-fame-brown" />
                  <span className="text-xs text-fame-dark/60 font-medium">
                    {f.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/food-spread.png"
                alt="Fa-Me Café food and drinks"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-fame-dark rounded-2xl p-6 shadow-xl">
              <p className="font-serif text-xl font-semibold text-fame-gold italic">
                &ldquo;Crafted Perfection
              </p>
              <p className="font-serif text-xl font-semibold text-white">
                in Every Cup&rdquo;
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
