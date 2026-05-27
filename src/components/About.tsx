import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Palette, Zap, Globe } from "lucide-react";
import GlassCard from "./GlassCard";

const skills = [
  { icon: Code2, title: "Development", desc: "React, TypeScript, Node.js and modern frameworks" },
  { icon: Palette, title: "Design", desc: "Responsive UI with attention to detail and aesthetics" },
  { icon: Zap, title: "Performance", desc: "Optimized, fast-loading applications and SEO-ready" },
  { icon: Globe, title: "Accessibility", desc: "Inclusive experiences that work for everyone" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-2 text-sm font-semibold tracking-widest text-accent-light uppercase">
            About me
          </p>
          <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl">
            Who I Am
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-400">
            I'm a full-stack developer who loves turning complex problems into
            elegant, user-friendly solutions. With experience across the entire
            stack, I bring ideas to life from concept to deployment.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 * i, duration: 0.5 }}
            >
              <GlassCard className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent-light">
                  <s.icon size={24} />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-white">
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-400">
                  {s.desc}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
