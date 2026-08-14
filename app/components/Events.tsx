"use client";

import { motion } from "framer-motion";

const events = [
  {
    number: "01",
    title: "AI Workshops",
    description:
      "Hands-on sessions on machine learning, deep learning, and emerging AI tools.",
    icon: "◈",
  },
  {
    number: "02",
    title: "Hackathons",
    description:
      "Build fast, break things, and ship real AI projects under pressure.",
    icon: "⚡",
  },
  {
    number: "03",
    title: "Tech Talks",
    description:
      "Industry experts and alumni share insights on where AI is headed.",
    icon: "◉",
  },
  {
    number: "04",
    title: "Project Showcases",
    description:
      "A platform to demonstrate what AICE members have built and created.",
    icon: "◆",
  },
];

export default function Events() {
  return (
    <section
      id="events"
      className="relative overflow-hidden bg-[#05070A] px-6 py-24 md:py-32"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/5 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* Section heading - ONLY ONE */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-cyan-400">
            What We Do
          </p>

          <h2 className="text-4xl font-bold text-[#F5F7FA] md:text-6xl">
            Explore Our{" "}
            <span className="text-cyan-400">Events.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#8B93A1] md:text-lg">
            Learn, build, collaborate, and connect through experiences
            designed to help students grow in Artificial Intelligence.
          </p>
        </motion.div>

        {/* Four event cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {events.map((event, index) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] p-8 backdrop-blur-sm transition-all duration-300 hover:border-cyan-400/40 hover:bg-cyan-400/[0.04] hover:shadow-[0_0_45px_rgba(0,217,255,0.08)]"
            >
              {/* Event number */}
              <span className="absolute right-7 top-6 text-sm font-medium text-white/20 transition-colors duration-300 group-hover:text-cyan-400/50">
                {event.number}
              </span>

              {/* Hover glow */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              {/* Icon */}
              <div className="relative mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-2xl text-cyan-400 transition-all duration-300 group-hover:border-cyan-400/50 group-hover:bg-cyan-400/20 group-hover:shadow-[0_0_25px_rgba(0,217,255,0.15)]">
                {event.icon}
              </div>

              {/* Event content */}
              <div className="relative">
                <h3 className="text-2xl font-bold text-[#F5F7FA]">
                  {event.title}
                </h3>

                <p className="mt-4 max-w-md leading-7 text-[#8B93A1]">
                  {event.description}
                </p>

                <div className="mt-7 flex items-center gap-2 text-sm font-medium text-cyan-400">
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    Explore
                  </span>
                  <span>→</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}