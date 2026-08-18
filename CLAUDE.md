# Development & AI Toolchain Guidelines (`CLAUDE.md`)

This repository follows standard AI toolchain conventions and strict frontend development patterns for the FlyRank Frontend AI Engineering internship.

---

## 🛠️ Build & Verification Commands

- **Install Dependencies:** `npm install`
- **Development Server:** `npm run dev`
- **Production Build:** `npm run build`
- **Type Checking:** `npm run typecheck`
- **Preview Build:** `npm run preview`

---

## 🎨 Code Style & Architectural Guidelines

### TypeScript & React
- Use **TypeScript** strict mode for all source files.
- Prefer functional React components typed with explicit interfaces or types.
- Maintain clear component separation and avoid unnecessary global dependencies.

### Commit Conventions (Conventional Commits)
All commit messages must follow the [Conventional Commits specification](https://www.conventionalcommits.org/):
- `feat:` New features or UI components.
- `fix:` Bug fixes.
- `docs:` Documentation changes (`README.md`, comments).
- `style:` Formatting, missing semi-colons, no code change.
- `refactor:` Refactoring production code without behavior changes.
- `test:` Adding or updating tests.
- `chore:` Maintenance tasks, dependency updates, configuration files.

---

## 🤖 AI Assistant Instructions
- Keep all modifications minimal, purposeful, and verifiable.
- Always run `npm run typecheck` or `npm run build` to verify changes before finalizing work.
- Maintain clean, self-descriptive git history adhering to Conventional Commits.

---

## Project Rules

1. Preserve the existing environment verification UI when adding new features; do not remove or replace existing functionality unless explicitly requested.
2. Settings and form controls must use semantic HTML, explicit labels, keyboard-accessible controls, and appropriate ARIA attributes where needed.
3. Form validation must explicitly handle required, invalid, empty, and boundary inputs, and password confirmation must be checked before submission.
4. Before committing application changes, run `npm run typecheck` and `npm run build` and fix any errors.
5. Keep feature scope controlled: do not create additional components, utilities, dependencies, or abstractions unless they are justified by the requirements.
