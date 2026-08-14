"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import NetworkBackground from "./NetworkBackground";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-[#05070A] px-4 sm:px-6"
    >
      <NetworkBackground />

      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-[2] h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-[90px] sm:h-[400px] sm:w-[400px] sm:blur-[110px] md:h-[500px] md:w-[500px]" />

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center text-center">

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -6, 0],
          }}
          transition={{
            opacity: { duration: 0.8 },
            scale: { duration: 0.8 },
            y: {
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
          className="mb-3 sm:mb-5"
        >
          <Image
            src="/aice-logo.jpeg"
            alt="AICE Logo"
            width={120}
            height={120}
            priority
            className="h-16 w-16 object-contain sm:h-20 sm:w-20 md:h-28 md:w-28"
          />
        </motion.div>

        {/* AICE */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl font-bold tracking-[-0.05em] text-white sm:text-7xl md:text-8xl lg:text-9xl"
        >
          AI<span className="text-cyan-400">C</span>E
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-3 max-w-[90%] text-[10px] uppercase tracking-[0.15em] text-[#8B93A1] sm:text-xs sm:tracking-[0.2em] md:text-base"
        >
          AI Innovation Community for Excellence
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-5 max-w-[90%] text-sm leading-6 text-gray-300 sm:max-w-xl sm:text-base md:mt-6 md:text-lg md:leading-7"
        >
          Where curiosity meets code — building the future of AI at CE
          Chengannur.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-8 flex w-full max-w-xs flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:gap-4 md:mt-10"
        >
          <a
            href="#join"
            className="w-full rounded-full bg-cyan-400 px-6 py-3 text-center text-sm font-semibold text-black transition-all hover:bg-cyan-300 sm:w-auto sm:px-7 sm:py-3.5 sm:text-base"
          >
            Join the Community
          </a>

          <a
            href="#events"
            className="w-full rounded-full border border-white/20 bg-black/20 px-6 py-3 text-center text-sm text-gray-200 backdrop-blur-sm transition-all hover:border-cyan-400 hover:text-cyan-400 sm:w-auto sm:px-7 sm:py-3.5 sm:text-base"
          >
            Explore Events
          </a>
        </motion.div>

        {/* Scroll */}
        <motion.a
          href="#about"
          animate={{ y: [0, 6, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-6 text-[9px] uppercase tracking-[0.3em] text-gray-500 sm:bottom-7 sm:text-xs"
        >
          Scroll
          <span className="ml-2 text-cyan-400">↓</span>
        </motion.a>
      </div>
    </section>
  );
}