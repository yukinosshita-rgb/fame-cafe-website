"use client";

import { MapPin, Phone, Clock } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-fame-dark text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Image
                src="/images/logo.png"
                alt="Fa-Me Café"
                width={40}
                height={40}
                className="invert brightness-200"
              />
              <div>
                <p className="font-serif text-lg font-semibold">Fa-Me Café</p>
                <p className="text-[9px] tracking-[0.2em] text-fame-gold/70 italic">
                  Crafted Perfection in Every Cup
                </p>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed">
              A cozy coffee shop serving specialty coffee, artisan pastries, and
              warm moments across Metro Manila.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-fame-gold mb-6 text-sm uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Menu", href: "#menu" },
                { label: "About Us", href: "#about" },
                { label: "Events", href: "#events" },
                { label: "Franchise", href: "#franchise" },
                { label: "Reviews", href: "#reviews" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/40 hover:text-fame-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-fame-gold mb-6 text-sm uppercase tracking-wider">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-white/40">
                <MapPin size={18} className="text-fame-gold flex-shrink-0 mt-0.5" />
                <span>
                  Lot 13, Rainbow Ave, Village,
                  <br />
                  Caloocan, Metro Manila
                </span>
              </li>
              <li className="flex gap-3 text-sm text-white/40">
                <Phone size={18} className="text-fame-gold flex-shrink-0" />
                <span>Contact via Facebook</span>
              </li>
              <li className="flex gap-3 text-sm text-white/40">
                <Clock size={18} className="text-fame-gold flex-shrink-0" />
                <span>Daily 2:00 PM - 2:00 AM</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-fame-gold mb-6 text-sm uppercase tracking-wider">
              Branches
            </h4>
            <ul className="space-y-2 text-sm text-white/40">
              <li>Rainbow, Caloocan</li>
              <li>Camarin, Caloocan</li>
              <li>Deparo</li>
              <li>Zabarte</li>
              <li>Bignay, Valenzuela</li>
              <li>NU Manila</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/25">
            &copy; {new Date().getFullYear()} Fa-Me Café. All rights reserved.
          </p>
          <p className="text-xs text-white/15">
            Pre-trial website for pitch presentation purposes only.
          </p>
        </div>
      </div>
    </footer>
  );
}
