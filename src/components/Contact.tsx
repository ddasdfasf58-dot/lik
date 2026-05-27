import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, Mail, MapPin, Phone } from "lucide-react";
import GlassCard from "./GlassCard";
import { sanitizeText } from "../utils/sanitize";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL: FormData = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<FormData>(INITIAL);

  const update = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const safe: FormData = {
      name: sanitizeText(form.name),
      email: sanitizeText(form.email),
      subject: sanitizeText(form.subject),
      message: sanitizeText(form.message),
    };

    console.log("[Contact] sanitized payload:", safe);

    setSubmitted(true);
    setForm(INITIAL);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="relative px-6 py-32">
      <div className="pointer-events-none absolute right-0 bottom-0 h-72 w-72 rounded-full bg-purple-500/15 blur-[120px]" />

      <div className="mx-auto max-w-6xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-2 text-sm font-semibold tracking-widest text-accent-light uppercase">
            Get in touch
          </p>
          <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl">
            Let's Work Together
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-400">
            Have a project in mind or just want to chat? Drop me a message and
            I'll get back to you as soon as possible.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Info cards */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex flex-col gap-4 lg:col-span-2"
          >
            {[
              { icon: Mail, label: "Email", value: "hello@example.com" },
              { icon: MapPin, label: "Location", value: "San Francisco, CA" },
              { icon: Phone, label: "Phone", value: "+1 (555) 000-0000" },
            ].map((item) => (
              <GlassCard key={item.label} className="flex items-center gap-4 p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent-light">
                  <item.icon size={20} />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase">
                    {item.label}
                  </p>
                  <p className="text-sm font-medium text-white">
                    {item.value}
                  </p>
                </div>
              </GlassCard>
            ))}
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="lg:col-span-3"
          >
            <GlassCard className="p-6" hover={false}>
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-1.5 block text-sm font-medium text-slate-300"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      maxLength={100}
                      value={form.name}
                      onChange={update("name")}
                      placeholder="John Doe"
                      className="w-full rounded-xl border border-glass-border bg-glass px-4 py-3 text-sm text-white placeholder-slate-600 outline-none backdrop-blur-xl transition-colors focus:border-accent-light"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-sm font-medium text-slate-300"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      maxLength={254}
                      value={form.email}
                      onChange={update("email")}
                      placeholder="john@example.com"
                      className="w-full rounded-xl border border-glass-border bg-glass px-4 py-3 text-sm text-white placeholder-slate-600 outline-none backdrop-blur-xl transition-colors focus:border-accent-light"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="mb-1.5 block text-sm font-medium text-slate-300"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    required
                    maxLength={200}
                    value={form.subject}
                    onChange={update("subject")}
                    placeholder="Project inquiry"
                    className="w-full rounded-xl border border-glass-border bg-glass px-4 py-3 text-sm text-white placeholder-slate-600 outline-none backdrop-blur-xl transition-colors focus:border-accent-light"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-sm font-medium text-slate-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    maxLength={2000}
                    value={form.message}
                    onChange={update("message")}
                    placeholder="Tell me about your project..."
                    className="w-full resize-none rounded-xl border border-glass-border bg-glass px-4 py-3 text-sm text-white placeholder-slate-600 outline-none backdrop-blur-xl transition-colors focus:border-accent-light"
                  />
                </div>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 font-semibold text-white shadow-lg shadow-accent-glow transition-all hover:brightness-110 disabled:opacity-50"
                  disabled={submitted}
                >
                  {submitted ? (
                    "Message Sent!"
                  ) : (
                    <>
                      Send Message <Send size={16} />
                    </>
                  )}
                </button>
              </form>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
