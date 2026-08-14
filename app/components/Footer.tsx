"use client";

import { motion } from "framer-motion";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Events", href: "#events" },
  { name: "Join", href: "#join" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#05070A] px-6 py-12">
      {/* Glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-cyan-400/5 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* Main footer */}
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <h3 className="text-2xl font-bold text-white">
              AI<span className="text-cyan-400">C</span>E
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              AI Innovation Community for Excellence
            </p>
          </motion.div>

          {/* Navigation */}
          <div className="flex flex-wrap justify-center gap-6">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm text-gray-400 transition-colors hover:text-cyan-400"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Socials */}
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-sm text-gray-400 transition-all hover:border-cyan-400/50 hover:text-cyan-400"
            >
              IG
            </a>

            <a
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-sm text-gray-400 transition-all hover:border-cyan-400/50 hover:text-cyan-400"
            >
              in
            </a>

            <a
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-sm text-gray-400 transition-all hover:border-cyan-400/50 hover:text-cyan-400"
            >
              GH
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 h-px bg-white/10" />

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-3 text-center text-xs text-gray-500 md:flex-row">
          <p>
            © {new Date().getFullYear()} AICE. All rights reserved.
          </p>

          <a
            href="mailto:aice@ceconline.edu"
            className="transition-colors hover:text-cyan-400"
          >
            aice@ceconline.edu
          </a>
        </div>
      </div>
    </footer>
  );
}