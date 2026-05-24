"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Carla Mendoza",
    text: "The coziest café I've ever been to! The Spanish Latte is perfection, and the brownies are to die for. I come here almost every day after work — it's my happy place.",
    rating: 5,
    branch: "Rainbow Branch",
  },
  {
    name: "Miguel Torres",
    text: "Perfect study spot. WiFi is fast, coffee is great, and they're open until 2AM. The Witchy Matcha Latte is my go-to fuel for late-night cramming sessions.",
    rating: 5,
    branch: "Camarin Branch",
  },
  {
    name: "Sophia Reyes",
    text: "Had my birthday here and the staff made it so special! Intimate and warm setting. The pasta is surprisingly good for a café — the Creamy Shrimp Pasta is a must-try!",
    rating: 5,
    branch: "Deparo Branch",
  },
  {
    name: "James Villanueva",
    text: "Found this gem when working remotely. Great ambiance, the guitar in the corner is a nice touch. Their croissants are freshly baked and amazing. Highly recommend!",
    rating: 5,
    branch: "Rainbow Branch",
  },
  {
    name: "Alyssa Cruz",
    text: "Love the aesthetic and the quality of drinks. Everything feels curated and intentional. The Caramel Macchiato and Choco Walnut Cookie combo is unbeatable.",
    rating: 4,
    branch: "Zabarte Branch",
  },
  {
    name: "Rico Santos",
    text: "The vibe here is unmatched — warm, cozy, and the staff treats you like family. Prices are very reasonable for the quality. This place deserves more recognition!",
    rating: 5,
    branch: "Bignay Branch",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 lg:py-32 bg-fame-cream">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.3em] uppercase text-fame-gold mb-4">
            Testimonials
          </p>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-fame-dark mb-4">
            What People Are Saying
          </h2>
          <p className="text-fame-dark/50 max-w-xl mx-auto text-lg">
            Rated 4.5/5 by our community of coffee lovers.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow border border-fame-dark/5 relative"
            >
              <Quote size={32} className="text-fame-gold/15 absolute top-6 right-6" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    size={16}
                    className={
                      j < review.rating
                        ? "fill-fame-gold text-fame-gold"
                        : "text-fame-dark/15"
                    }
                  />
                ))}
              </div>
              <p className="text-fame-dark/65 leading-relaxed mb-6 text-[15px]">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="border-t border-fame-dark/5 pt-4">
                <p className="font-semibold text-fame-dark">{review.name}</p>
                <p className="text-sm text-fame-dark/35">{review.branch}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
