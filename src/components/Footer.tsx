import { GitFork, Link, Globe } from "lucide-react";
import { sanitizeUrl } from "../utils/sanitize";

export default function Footer() {
  return (
    <footer className="border-t border-glass-border px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 sm:flex-row sm:justify-between">
        <p className="text-sm text-slate-500">
          &copy; {new Date().getFullYear()} Portfolio. All rights reserved.
        </p>

        <div className="flex gap-4">
          {[
            { icon: GitFork, label: "GitHub", href: "#" },
            { icon: Link, label: "LinkedIn", href: "#" },
            { icon: Globe, label: "Twitter", href: "#" },
          ].map((s) => (
            <a
              key={s.label}
              href={sanitizeUrl(s.href)}
              aria-label={s.label}
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-glass-border bg-glass text-slate-400 backdrop-blur-xl transition-colors hover:bg-glass-hover hover:text-white"
            >
              <s.icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
