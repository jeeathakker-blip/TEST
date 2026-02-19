# CLAUDE.md

This file provides guidance for AI assistants (such as Claude) working in this repository.

---

## Repository Overview

This is a newly initialized repository with no source code committed yet. As the project evolves, this file should be kept up to date with the codebase structure, conventions, and workflows.

---

## Getting Started

When the project is first set up, document the following here:

- **Language / Runtime**: (e.g., Python 3.12, Node.js 20, Go 1.22)
- **Framework**: (e.g., FastAPI, Next.js, Gin)
- **Package Manager**: (e.g., pip + uv, npm/pnpm, go mod)
- **Primary purpose of the repo**: (e.g., REST API, CLI tool, library)

---

## Directory Structure

Update this section once files are added. A typical layout to aim for:

```
.
├── CLAUDE.md          # This file — AI assistant guidance
├── README.md          # Human-facing project overview
├── src/               # Application source code
├── tests/             # Test files
├── docs/              # Documentation
├── scripts/           # Utility/dev scripts
└── .github/
    └── workflows/     # CI/CD pipeline definitions
```

---

## Development Workflow

### Branching Convention

- `main` — stable, production-ready code
- `dev` / `develop` — integration branch (if used)
- `feature/<short-description>` — new features
- `fix/<short-description>` — bug fixes
- `claude/<task-id>` — branches used by AI assistants

### Commit Message Style

Use concise, imperative-mood subject lines:

```
feat: add user authentication endpoint
fix: handle nil pointer in config loader
docs: update API usage examples
refactor: extract retry logic into helper
test: add unit tests for payment module
chore: bump dependency versions
```

Prefix reference: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `ci`, `perf`, `style`.

### Pull Requests

- Keep PRs focused and small when possible.
- Include a summary of what changed and why.
- Link to the relevant issue if one exists.
- Ensure CI passes before merging.

---

## Build & Run

> _Fill in once the project is set up._

```bash
# Install dependencies
<command>

# Run the application
<command>

# Build for production
<command>
```

---

## Testing

> _Fill in once the test suite is established._

```bash
# Run all tests
<command>

# Run tests with coverage
<command>

# Run a single test file / suite
<command>
```

### Testing Conventions

- Place test files alongside source files **or** in a dedicated `tests/` directory (pick one and stay consistent).
- Test file naming: `test_<module>.py` (Python), `<module>.test.ts` (TypeScript), `<module>_test.go` (Go), etc.
- Aim for unit tests on pure logic and integration tests on I/O boundaries.
- Do not commit tests that are intentionally skipped without a comment explaining why.

---

## Code Style & Linting

> _Fill in once linters/formatters are configured._

| Tool | Purpose | Run command |
|------|---------|-------------|
| _TBD_ | Linting | `<command>` |
| _TBD_ | Formatting | `<command>` |
| _TBD_ | Type checking | `<command>` |

Formatting and linting should be enforced in CI so that AI-generated code meets the same standards as human-written code.

---

## Environment Variables & Secrets

- Store secrets in `.env` (never commit this file — add it to `.gitignore`).
- Provide a `.env.example` file with placeholder values and documentation for every required variable.
- Prefer descriptive names: `DATABASE_URL`, `STRIPE_SECRET_KEY`, `LOG_LEVEL`.

---

## Dependencies

> _Fill in once dependencies are added._

When adding a new dependency, consider:

1. Is it actively maintained?
2. Does it have an acceptable license?
3. Is it the smallest tool that solves the problem?
4. Does adding it introduce a security risk?

---

## CI / CD

> _Fill in once pipelines are configured._

CI should run on every pull request and include at minimum:

- [ ] Lint
- [ ] Type check (if applicable)
- [ ] Unit tests
- [ ] Build (if applicable)

---

## AI Assistant Instructions

The following guidelines apply specifically to AI assistants (Claude, Copilot, etc.) working in this repository.

### General Principles

- **Read before modifying.** Always read a file before editing it.
- **Minimal changes.** Only change what is necessary for the task; avoid unrelated refactors or style fixes.
- **No security regressions.** Do not introduce SQL injection, XSS, command injection, path traversal, or insecure defaults.
- **No unused code.** Remove dead code instead of commenting it out.
- **No speculative features.** Implement only what is explicitly requested.

### Workflow

1. Understand the task fully before writing code.
2. Identify the files that need to change.
3. Make the minimal correct change.
4. Verify tests pass (run the test command above).
5. Commit with a clear message following the convention above.
6. Push to the designated branch and open a PR if required.

### What to Avoid

- Do not push directly to `main` without explicit permission.
- Do not commit `.env` files, credentials, or secrets.
- Do not introduce new dependencies without discussing them first.
- Do not rewrite large portions of working code to "clean it up" unless that is the explicit task.
- Do not add boilerplate comments that restate what the code does — only comment on *why* when it is non-obvious.

---

## Updating This File

Keep this file current as the project grows:

- When a new tool or framework is added, add a section for it.
- When conventions change, update the relevant section.
- When onboarding becomes painful, improve the "Getting Started" section.

This file is the single source of truth for how AI assistants should interact with this codebase.
