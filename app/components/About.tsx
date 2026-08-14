"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#05070A] px-6 py-24 md:py-32"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-[-150px] top-20 h-[350px] w-[350px] rounded-full bg-cyan-400/10 blur-[120px]" />

      <div className="pointer-events-none absolute bottom-0 right-[-150px] h-[350px] w-[350px] rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-cyan-400">
            Who We Are
          </p>

          <h2 className="text-4xl font-bold text-[#F5F7FA] md:text-6xl">
            About <span className="text-cyan-400">AICE</span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-[#8B93A1] md:text-lg">
            AICE is the AI-focused student community of College of Engineering
            Chengannur — a space for students who want to go beyond the
            classroom and build real things with Artificial Intelligence and
            Machine Learning.
          </p>
        </motion.div>

        {/* Main description */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mx-auto mb-16 max-w-4xl rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-center backdrop-blur-sm md:p-10"
        >
          <p className="text-lg leading-8 text-[#F5F7FA]/80">
            From late-night debugging sessions to hackathon wins, we're a
            community driven by{" "}
            <span className="text-cyan-400">curiosity</span>,{" "}
            <span className="text-cyan-400">collaboration</span>, and the
            drive to <span className="text-cyan-400">innovate</span>.
          </p>
        </motion.div>

        {/* Mission & Vision */}
        <div className="grid gap-6 md:grid-cols-2">

          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="group rounded-3xl border border-cyan-400/10 bg-white/[0.03] p-8 transition-all duration-300 hover:border-cyan-400/40 hover:bg-cyan-400/[0.04] hover:shadow-[0_0_40px_rgba(0,217,255,0.08)]"
          >
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-2xl">
              🎯
            </div>

            <h3 className="mb-4 text-2xl font-bold text-[#F5F7FA]">
              Our Mission
            </h3>

            <p className="leading-8 text-[#8B93A1]">
              To create a thriving ecosystem where students explore,
              experiment, and excel in AI — turning ideas into impactful
              projects.
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="group rounded-3xl border border-blue-500/10 bg-white/[0.03] p-8 transition-all duration-300 hover:border-blue-400/40 hover:bg-blue-400/[0.04] hover:shadow-[0_0_40px_rgba(59,130,246,0.08)]"
          >
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-400/10 text-2xl">
              👁️
            </div>

            <h3 className="mb-4 text-2xl font-bold text-[#F5F7FA]">
              Our Vision
            </h3>

            <p className="leading-8 text-[#8B93A1]">
              To position CE Chengannur as a hub of AI innovation, producing
              students who don't just use technology, but shape it.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}