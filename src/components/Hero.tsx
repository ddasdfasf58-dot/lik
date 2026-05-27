import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center px-6">
      {/* Gradient orbs */}
      <div className="pointer-events-none absolute top-1/4 -left-32 h-72 w-72 rounded-full bg-accent/20 blur-[120px]" />
      <div className="pointer-events-none absolute right-0 bottom-1/4 h-72 w-72 rounded-full bg-purple-500/20 blur-[120px]" />

      <div className="relative z-10 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-4 text-sm font-semibold tracking-widest text-accent-light uppercase"
        >
          Welcome to my portfolio
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
          className="mb-6 text-5xl leading-tight font-extrabold text-white md:text-7xl"
        >
          I build things
          <br />
          for the <span className="text-accent-light">web</span>.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mx-auto mb-10 max-w-xl text-lg text-slate-400"
        >
          A creative developer passionate about crafting beautiful,
          performant, and accessible digital experiences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <a
            href="#projects"
            className="rounded-full bg-accent px-8 py-3 font-semibold text-white shadow-lg shadow-accent-glow transition-all hover:brightness-110"
          >
            View Projects
          </a>
          <a
            href="#about"
            className="rounded-full border border-glass-border bg-glass px-8 py-3 font-semibold text-white backdrop-blur-xl transition-colors hover:bg-glass-hover"
          >
            About Me
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.a
          href="#about"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-slate-500 transition-colors hover:text-accent-light"
        >
          <ArrowDown size={28} />
        </motion.a>
      </motion.div>
    </section>
  );
}
