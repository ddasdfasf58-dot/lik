# AGENTS.md

## Cursor Cloud specific instructions

This is a Vite + React + TypeScript portfolio site using Tailwind CSS v4 and Framer Motion.

### Quick reference

| Task | Command |
|------|---------|
| Install deps | `npm install` |
| Dev server | `npm run dev` (serves on `http://localhost:5173`) |
| Lint | `npm run lint` |
| Build | `npm run build` |
| Preview prod | `npm run preview` |

### Notes

- Tailwind CSS v4 uses the `@tailwindcss/vite` plugin — there is no `tailwind.config` file. Theme tokens are defined in `src/index.css` via `@theme`.
- `lucide-react` no longer ships brand icons (Github, Twitter, etc.). Use generic alternatives from the library.
- The dev server binds to `localhost:5173` by default. Pass `--host 0.0.0.0` to expose on all interfaces.
- No backend or database is required; this is a static front-end app.
