# CLAUDE.md

This file provides guidance for AI assistants (such as Claude) working in this repository.

---

## Repository Overview

A pixel-art themed React whiteboard application with a sliding notes panel. Built with Vite, React 18, and Tailwind CSS v3.

- **Language / Runtime**: JavaScript (ES Modules), Node.js 20+
- **Framework**: React 18
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS v3 + inline styles for dynamic values
- **Font**: "Press Start 2P" (Google Fonts) — used globally
- **Primary purpose**: Interactive whiteboard UI with a sliding notes sidebar

---

## Directory Structure

```
.
├── CLAUDE.md              # This file — AI assistant guidance
├── index.html             # Vite HTML entry point (loads Google Font)
├── package.json           # Dependencies and scripts
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind CSS configuration
├── postcss.config.js      # PostCSS configuration
└── src/
    ├── main.jsx           # React DOM entry point
    ├── App.jsx            # Root component (whiteboard + notes panel)
    └── index.css          # Tailwind directives + global font rule
```

---

## Development Workflow

### Branching Convention

- `main` — stable, production-ready code
- `feature/<short-description>` — new features
- `fix/<short-description>` — bug fixes
- `claude/<task-id>` — branches used by AI assistants

### Commit Message Style

Use concise, imperative-mood subject lines:

```
feat: add sticky note creation to whiteboard
fix: correct tab slide animation on mobile
docs: update component usage in CLAUDE.md
refactor: extract NoteCard into its own component
style: adjust corkboard dot pattern density
```

Prefix reference: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `ci`, `perf`, `style`.

### Pull Requests

- Keep PRs focused and small when possible.
- Include a summary of what changed and why.
- Link to the relevant issue if one exists.
- Ensure CI passes before merging.

---

## Build & Run

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Testing

> No test suite configured yet. Add Vitest when tests are needed.

```bash
# Run all tests (once configured)
npm run test
```

### Testing Conventions

- Place test files in `src/__tests__/` or alongside components as `Component.test.jsx`.
- Use Vitest + React Testing Library for unit/component tests.
- Do not commit tests that are intentionally skipped without a comment explaining why.

---

## Code Style & Linting

| Tool | Purpose | Run command |
|------|---------|-------------|
| ESLint | Linting | `npm run lint` |

Tailwind utility classes are preferred for static styles. Use inline `style={{}}` props only for dynamic values (e.g., `width: notesOpen ? '25vw' : '0'`).

---

## Key UI Architecture

### Layout

The app uses a horizontal flex layout:

```
┌────────────────────────────┬──────┬──────────────┐
│                            │      │              │
│   Whiteboard (flex-1)      │ Tab  │ Notes Panel  │
│   bg: #c8a97e              │ btn  │ (25vw / 0)   │
│   corkboard texture        │      │              │
└────────────────────────────┴──────┴──────────────┘
```

- **Whiteboard**: `flex-1`, always visible, corkboard color `#c8a97e` with dot-grid texture.
- **Tab button**: Vertical text (`writing-mode: vertical-rl`), always visible on the right edge. Clicking toggles the notes panel.
- **Notes Panel**: Width transitions between `0` and `25vw` with a CSS `transition-all duration-500`. The inner div stays at `25vw` width; the outer wrapper clips it with `overflow-hidden`.

### Styling Conventions

- **Pixel art shadows**: `boxShadow: '4px 4px 0 #000'` (hard offset, no blur).
- **No border-radius**: All elements use sharp corners.
- **Font**: `'Press Start 2P', cursive` applied globally via `index.css`.
- **Color palette**:
  - Corkboard: `#c8a97e`
  - Corkboard frame/header: `#8B5E3C`
  - Tab / panel bg: `#2d1b69` / `#0f0f23`
  - Accent purple: `#a78bfa`

---

## Environment Variables & Secrets

- Store secrets in `.env` (never commit this file — add it to `.gitignore`).
- Provide a `.env.example` file with placeholder values.

---

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^18.2.0 | UI framework |
| react-dom | ^18.2.0 | DOM renderer |
| vite | ^5.0.0 | Build tool / dev server |
| @vitejs/plugin-react | ^4.0.0 | Vite React plugin |
| tailwindcss | ^3.3.5 | Utility-first CSS |
| postcss | ^8.4.31 | CSS processing |
| autoprefixer | ^10.4.16 | CSS vendor prefixes |

When adding a new dependency, consider:

1. Is it actively maintained?
2. Does it have an acceptable license?
3. Is it the smallest tool that solves the problem?
4. Does adding it introduce a security risk?

---

## CI / CD

> No pipelines configured yet.

CI should run on every pull request and include at minimum:

- [ ] Lint (`npm run lint`)
- [ ] Build (`npm run build`)

---

## AI Assistant Instructions

### General Principles

- **Read before modifying.** Always read a file before editing it.
- **Minimal changes.** Only change what is necessary for the task; avoid unrelated refactors.
- **No security regressions.** No XSS, command injection, or insecure defaults.
- **No unused code.** Remove dead code instead of commenting it out.
- **No speculative features.** Implement only what is explicitly requested.

### Workflow

1. Understand the task fully before writing code.
2. Identify the files that need to change.
3. Make the minimal correct change.
4. Commit with a clear message following the convention above.
5. Push to the designated branch.

### What to Avoid

- Do not push directly to `main` without explicit permission.
- Do not commit `.env` files, credentials, or secrets.
- Do not introduce new dependencies without discussing them first.
- Do not add `border-radius` or gradient backgrounds — maintain the pixel art aesthetic.
- Do not change the global font away from "Press Start 2P" without explicit instruction.

---

## Updating This File

Keep this file current as the project grows:

- When a new component is added, document its purpose here.
- When styling conventions change, update the Key UI Architecture section.
- This file is the single source of truth for how AI assistants should interact with this codebase.
