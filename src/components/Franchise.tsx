"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, Shield, Lightbulb, Handshake, Send } from "lucide-react";
import Image from "next/image";

const benefits = [
  {
    icon: TrendingUp,
    title: "Proven & Growing",
    description: "Multiple branches across Metro Manila — Rainbow, Deparo, Zabarte, Bignay, Camarin, NU.",
  },
  {
    icon: Shield,
    title: "Full Support System",
    description: "Complete training, operations manual, and ongoing guidance from day one.",
  },
  {
    icon: Lightbulb,
    title: "Lifestyle Freedom",
    description: "Work from your own place — a real game-changer for franchise partners.",
  },
  {
    icon: Handshake,
    title: "Community Network",
    description: "Join a family of partners who serve good coffee and create connections.",
  },
];

const testimonials = [
  {
    quote: "I once dreamed of owning a café. Now it's my reality. And it earns even when I'm not there.",
    name: "Engr. Jason and Melissa Javier",
    branch: "Fa-Me Café Deparo",
    image: "/images/franchise-deparo.png",
  },
  {
    quote: "Franchising our own café business is nothing short of rewarding. Letting us serve good coffee and create connections within the community.",
    name: "Engr. Algeb and Joy Sanchez",
    branch: "Fa-Me Café Zabarte",
    image: "/images/franchise-zabarte.png",
  },
  {
    quote: "Franchising to Fa-Me Café gives us a lot of freedom in our lifestyle. Working from our own place has been a real game-changer for us.",
    name: "Noel Imperial and Cindy Gonzales",
    branch: "Fa-Me Café Bignay",
    image: "/images/franchise-bignay.png",
  },
];

export default function Franchise() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="franchise" className="py-24 lg:py-32 bg-fame-warm">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.3em] uppercase text-fame-gold mb-4">
            Franchise Opportunity
          </p>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-fame-dark mb-4">
            Own a Fa-Me Café
          </h2>
          <p className="text-fame-dark/50 max-w-2xl mx-auto text-lg">
            Now open for franchise. Be part of a growing community of café
            owners who turned their dreams into reality.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {benefits.map((benefit, i) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-white rounded-2xl p-8 text-center shadow-sm border border-fame-dark/5 hover:shadow-lg hover:border-fame-gold/20 transition-all group"
            >
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-fame-gold/10 mb-5 group-hover:bg-fame-gold/20 transition-colors">
                <benefit.icon size={24} className="text-fame-brown" />
              </div>
              <h3 className="font-semibold text-fame-dark mb-2">{benefit.title}</h3>
              <p className="text-sm text-fame-dark/45 leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h3 className="font-serif text-2xl font-bold text-fame-dark text-center mb-10">
            Hear From Our Franchise Partners
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.branch}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="relative rounded-2xl overflow-hidden shadow-xl aspect-square group"
              >
                <Image
                  src={t.image}
                  alt={t.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-fame-dark/90 via-fame-dark/40 to-fame-dark/20" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-white/90 text-sm leading-relaxed mb-3 italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <p className="text-fame-gold font-semibold text-sm">{t.name}</p>
                  <p className="text-white/40 text-xs">{t.branch}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl"
          >
            <Image
              src="/images/franchise-open.png"
              alt="Fa-Me Café franchise"
              fill
              className="object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h3 className="font-serif text-2xl font-bold text-fame-dark mb-2">
              Franchise Inquiry
            </h3>
            <p className="text-fame-dark/45 text-sm mb-8">
              Interested in owning a Fa-Me Café? Let&apos;s talk.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  className="w-full rounded-xl border border-fame-dark/10 bg-white px-5 py-3.5 text-sm text-fame-dark placeholder-fame-dark/25 transition-all"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  className="w-full rounded-xl border border-fame-dark/10 bg-white px-5 py-3.5 text-sm text-fame-dark placeholder-fame-dark/25 transition-all"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <input
                  type="tel"
                  placeholder="Phone Number"
                  required
                  className="w-full rounded-xl border border-fame-dark/10 bg-white px-5 py-3.5 text-sm text-fame-dark placeholder-fame-dark/25 transition-all"
                />
                <input
                  type="text"
                  placeholder="Preferred Location"
                  className="w-full rounded-xl border border-fame-dark/10 bg-white px-5 py-3.5 text-sm text-fame-dark placeholder-fame-dark/25 transition-all"
                />
              </div>
              <textarea
                placeholder="Tell us about yourself and why you'd like to franchise Fa-Me Café..."
                rows={4}
                className="w-full rounded-xl border border-fame-dark/10 bg-white px-5 py-3.5 text-sm text-fame-dark placeholder-fame-dark/25 transition-all resize-none"
              />
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-fame-dark py-4 text-sm font-semibold tracking-wider text-white transition-all hover:bg-fame-charcoal"
              >
                {submitted ? (
                  "Thank you! We'll reach out soon."
                ) : (
                  <>
                    <Send size={16} />
                    Submit Inquiry
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
