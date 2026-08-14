"use client";

import { motion } from "framer-motion";

export default function Join() {
  return (
    <section
      id="join"
      className="relative overflow-hidden bg-[#05070A] px-6 py-24 md:py-32"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-[140px]" />

      {/* Grid background */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(0,217,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(0,217,255,0.025)_1px,transparent_1px)] bg-[size:50px_50px]" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative z-10 mx-auto max-w-4xl text-center"
      >
        {/* Small label */}
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-cyan-400">
          Join AICE
        </p>

        {/* Main heading */}
        <h2 className="text-4xl font-bold tracking-tight text-[#F5F7FA] md:text-6xl">
          Ready to Build the{" "}
          <span className="text-cyan-400">Future?</span>
        </h2>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#8B93A1] md:text-lg">
          Become part of a community that's redefining what students can
          create with AI.
        </p>

        {/* Button */}
        <motion.a
          href="#"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-cyan-400 px-8 py-4 font-semibold text-black shadow-[0_0_30px_rgba(0,217,255,0.2)] transition-all duration-300 hover:bg-cyan-300 hover:shadow-[0_0_45px_rgba(0,217,255,0.35)]"
        >
          Join AICE Today
          <span className="text-lg">→</span>
        </motion.a>
      </motion.div>
    </section>
  );
}