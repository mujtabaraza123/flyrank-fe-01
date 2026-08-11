# FlyRank Frontend AI Engineering Internship — FE-01: Environment & AI Toolchain

This repository contains the baseline environment and AI toolchain setup for **Assignment FE-01** of the FlyRank Frontend AI Engineering Internship.

---

## ⚡ Overview

FE-01 establishes a minimal, robust, and modern frontend environment using React, TypeScript, and Vite. It enforces strict code quality and includes clear AI toolchain operational rules in `CLAUDE.md`.

### 🛠️ Tech Stack & Toolchain
- **Framework:** React 18
- **Language:** TypeScript 5 (Strict Mode)
- **Build Tool / Bundler:** Vite 5
- **Package Manager:** npm
- **Target Node.js Version:** `v24.x` (compatible with LTS)

---

## 📂 Project Structure

```text
Assignment_intern/
├── LICENSE              # MIT Open Source License
├── .gitignore           # Git exclusions for dependencies and build artifacts
├── CLAUDE.md            # AI toolchain operational guidelines & standards
├── README.md            # Project documentation and setup instructions
├── package.json         # Project scripts and dependencies
├── tsconfig.json        # Strict TypeScript compiler configuration
├── vite.config.ts       # Vite bundler configuration
├── index.html           # Main HTML entry point
└── src/
    ├── main.tsx         # Application entry renderer
    ├── App.tsx          # Minimal environment verification UI
    ├── index.css        # Baseline design tokens & styles
    └── vite-env.d.ts    # Vite environment type declarations
```

---

## 🚀 Quick Start Guide

### 1. Prerequisites
Ensure you have Node.js and npm installed on your system:
```bash
node -v   # Expected v18+ (tested on v24.19.0)
npm -v    # Expected v9+
```

### 2. Installation
Install the project dependencies:
```bash
npm install
```

### 3. Development Server
Start the local development server with instant HMR (Hot Module Replacement):
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the verification interface.

### 4. Environment Verification Checklist

Run the following commands to verify that your development toolchain is functioning correctly:

| Verification Step | Command | Expected Outcome |
| :--- | :--- | :--- |
| **Dev Server** | `npm run dev` | Starts HMR dev server at `http://localhost:3000` displaying the **Environment Active** status badge |
| **Type Check** | `npm run typecheck` | `tsc` completes cleanly with **0 errors** |
| **Production Build** | `npm run build` | Compiles type-checked static bundle into `dist/index.html` and `dist/assets/` |
| **Preview Build** | `npm run preview` | Serves the production build locally for final QA |

---

## 🤖 AI Toolchain Guidelines

This repository includes a dedicated `CLAUDE.md` file designed for AI assistant toolchains. It outlines formatting rules, command registries, and Conventional Commit requirements (`feat:`, `fix:`, `docs:`, `chore:`).

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
