import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, GitFork } from "lucide-react";
import GlassCard from "./GlassCard";

const projects = [
  {
    title: "E-Commerce Platform",
    desc: "A full-featured online store with cart, checkout, and payment integration built with React and Node.js.",
    tags: ["React", "Node.js", "Stripe", "PostgreSQL"],
    color: "from-indigo-500/20 to-purple-500/20",
  },
  {
    title: "Task Management App",
    desc: "Real-time collaborative task board with drag-and-drop, notifications, and team workspaces.",
    tags: ["TypeScript", "Next.js", "WebSocket", "Prisma"],
    color: "from-cyan-500/20 to-blue-500/20",
  },
  {
    title: "AI Chat Interface",
    desc: "A conversational AI interface with streaming responses, markdown support, and conversation history.",
    tags: ["React", "OpenAI", "Tailwind", "Vercel"],
    color: "from-emerald-500/20 to-teal-500/20",
  },
  {
    title: "Analytics Dashboard",
    desc: "Interactive data visualization dashboard with real-time metrics, charts, and export capabilities.",
    tags: ["D3.js", "React", "GraphQL", "AWS"],
    color: "from-amber-500/20 to-orange-500/20",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="relative px-6 py-32">
      <div className="pointer-events-none absolute top-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-accent/10 blur-[150px]" />

      <div className="mx-auto max-w-6xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-2 text-sm font-semibold tracking-widest text-accent-light uppercase">
            My work
          </p>
          <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl">
            Featured Projects
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-400">
            A selection of projects that showcase my skills and passion for
            building great digital products.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 * i, duration: 0.5 }}
            >
              <GlassCard className="group overflow-hidden">
                {/* Gradient header */}
                <div
                  className={`h-48 bg-gradient-to-br ${p.color} flex items-center justify-center`}
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-2xl font-bold text-white backdrop-blur-sm">
                    {p.title.charAt(0)}
                  </div>
                </div>

                <div className="p-6">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-xl font-bold text-white">
                      {p.title}
                    </h3>
                    <div className="flex gap-2 text-slate-500 transition-colors">
                      <button type="button" className="hover:text-white" aria-label="GitHub">
                        <GitFork size={18} />
                      </button>
                      <button type="button" className="hover:text-white" aria-label="Live demo">
                        <ExternalLink size={18} />
                      </button>
                    </div>
                  </div>

                  <p className="mb-4 text-sm leading-relaxed text-slate-400">
                    {p.desc}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-glass-border bg-glass px-3 py-1 text-xs font-medium text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
