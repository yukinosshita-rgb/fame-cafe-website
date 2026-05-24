"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const categories = [
  "All",
  "Coffee",
  "Non-Coffee",
  "Frappes",
  "Pasta",
  "Pastries",
] as const;

type Category = (typeof categories)[number];

interface MenuItem {
  name: string;
  price: string;
  category: Exclude<Category, "All">;
  description: string;
  badge?: string;
}

const menuItems: MenuItem[] = [
  {
    name: "Spanish Latte",
    price: "₱140",
    category: "Coffee",
    description: "Smooth espresso blended with sweetened condensed milk and fresh milk",
    badge: "Best Seller",
  },
  {
    name: "Iced Americano",
    price: "₱120",
    category: "Coffee",
    description: "Bold double-shot espresso over ice with cold water",
  },
  {
    name: "Café Latte",
    price: "₱130",
    category: "Coffee",
    description: "Classic espresso with steamed milk and a light foam top",
  },
  {
    name: "Cappuccino",
    price: "₱130",
    category: "Coffee",
    description: "Equal parts espresso, steamed milk, and velvety foam",
  },
  {
    name: "Caramel Macchiato",
    price: "₱150",
    category: "Coffee",
    description: "Vanilla-infused milk with espresso and caramel drizzle",
    badge: "Popular",
  },
  {
    name: "Dirty Matcha",
    price: "₱155",
    category: "Coffee",
    description: "Premium matcha layered with a shot of bold espresso",
  },
  {
    name: "Witchy Matcha Latte",
    price: "₱145",
    category: "Non-Coffee",
    description: "Activated charcoal swirled into creamy premium matcha",
    badge: "Signature",
  },
  {
    name: "Dark Chocolate",
    price: "₱135",
    category: "Non-Coffee",
    description: "Rich Belgian dark chocolate blended with steamed milk",
  },
  {
    name: "Strawberry Milk",
    price: "₱130",
    category: "Non-Coffee",
    description: "Sweet strawberry syrup with fresh cold milk",
  },
  {
    name: "Taro Latte",
    price: "₱135",
    category: "Non-Coffee",
    description: "Earthy taro root blended into creamy steamed milk",
  },
  {
    name: "Matcha Frappe",
    price: "₱160",
    category: "Frappes",
    description: "Premium matcha blended with ice and topped with cream",
    badge: "Must Try",
  },
  {
    name: "Cookies & Cream Frappe",
    price: "₱155",
    category: "Frappes",
    description: "Crushed cookies blended into a frozen creamy base",
  },
  {
    name: "Caramel Frappe",
    price: "₱150",
    category: "Frappes",
    description: "Buttery caramel swirled into a frosty blended treat",
  },
  {
    name: "Creamy Shrimp Pasta",
    price: "₱195",
    category: "Pasta",
    description: "Fettuccine in a rich cream sauce with succulent shrimp and lemon",
    badge: "Chef's Pick",
  },
  {
    name: "Carbonara",
    price: "₱175",
    category: "Pasta",
    description: "Classic creamy carbonara with bacon and parmesan",
  },
  {
    name: "Aglio Olio",
    price: "₱165",
    category: "Pasta",
    description: "Spaghetti sautéed in garlic-infused olive oil with chili flakes",
  },
  {
    name: "Brownies",
    price: "₱85",
    category: "Pastries",
    description: "Rich, dense chocolate brownies with an intense cocoa flavor",
    badge: "Popular",
  },
  {
    name: "Choco Walnut Cookie",
    price: "₱75",
    category: "Pastries",
    description: "Crunchy cookie loaded with chocolate chunks and walnuts",
  },
  {
    name: "Croissant",
    price: "₱95",
    category: "Pastries",
    description: "Buttery, flaky French-style croissant baked golden",
  },
];

export default function MenuSection() {
  const [active, setActive] = useState<Category>("All");

  const filtered =
    active === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === active);

  return (
    <section id="menu" className="py-24 lg:py-32 bg-fame-cream">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.3em] uppercase text-fame-gold mb-4">
            Our Offerings
          </p>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-fame-dark mb-4">
            The Menu
          </h2>
          <p className="text-fame-dark/50 max-w-xl mx-auto text-lg italic">
            Crafted with care, served with warmth.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-14"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`rounded-full px-6 py-2.5 text-sm font-medium transition-all ${
                active === cat
                  ? "bg-fame-dark text-white shadow-md"
                  : "bg-white text-fame-dark/60 hover:bg-fame-dark/5 border border-fame-dark/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className="group relative bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-fame-dark/5 hover:border-fame-gold/30"
              >
                {item.badge && (
                  <span className="absolute top-4 right-4 text-xs font-semibold bg-fame-gold/15 text-fame-brown px-3 py-1 rounded-full">
                    {item.badge}
                  </span>
                )}
                <h3 className="font-serif text-lg font-semibold text-fame-dark group-hover:text-fame-brown transition-colors mb-2">
                  {item.name}
                </h3>
                <p className="text-sm text-fame-dark/45 mb-4 leading-relaxed">
                  {item.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-serif text-xl font-bold text-fame-brown">
                    {item.price}
                  </span>
                  <span className="text-xs text-fame-dark/25 tracking-wider">
                    {item.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
