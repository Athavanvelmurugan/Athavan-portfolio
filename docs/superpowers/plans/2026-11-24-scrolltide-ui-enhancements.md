# Scrolltide UI Enhancements Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Upgrade Athavan V's portfolio with high-polish Scrolltide-inspired UI templates, including a Liquid Glass / Glow CTA Button, Framer Motion Gliding Pill Navbar, Spotlight Project Cards, and an animated Step-Path timeline.

**Architecture:** Integrate modular, performance-optimized micro-interactions into existing React 19 + Tailwind v4 + Framer Motion components. Use Framer Motion's `layoutId` for smooth layout morphs, CSS `@property` / radial gradients for hardware-accelerated cursor lighting, and SVG motion path transitions for timeline steps.

**Tech Stack:** React 19, TypeScript, Tailwind CSS v4, Framer Motion 13, Lucide React, Vite 8.

**Spec:** Inspired by live Scrolltide templates (`liquid-glass-button`, `glow-ring-button`, `morph-navbar`, `step-path`, and `element-cards`).

## Global Constraints
- Must build cleanly with `npm run build` (`tsc -b && vite build`) without type errors.
- Must preserve existing responsive layouts (mobile drawers, sticky desktop headers).
- Must maintain dark/light contrast standards and seamless interactions.

---

### Task 1: Create Reusable Scrolltide Liquid Glass Button & Enhance UI Buttons

**Files:**
- Create: `Athavan-portfolio/src/components/ui/LiquidGlassButton.tsx`
- Modify: `Athavan-portfolio/src/components/hero/HeroSection.tsx`

**Interfaces:**
- Produces: `LiquidGlassButton: React.FC<{ children: React.ReactNode; onClick?: () => void; iconRight?: boolean; className?: string }>`

- [ ] **Step 1: Implement `LiquidGlassButton.tsx`**
  Implement the component with specular top inset highlight (`box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.25)`), sweeping gradient light beam on hover, spring tap physics (`whileTap={{ scale: 0.97 }}`), and subtle radial glow underlay.
- [ ] **Step 2: Update `HeroSection.tsx` to use `LiquidGlassButton` for the primary CTA**
  Replace standard button with `LiquidGlassButton` on "Explore My Work" linking to `#systems`.
- [ ] **Step 3: Verify TypeScript compilation**
  Run `npm run build` in `Athavan-portfolio` to ensure 0 build errors.

---

### Task 2: Implement Gliding Glass Pill on Navbar

**Files:**
- Modify: `Athavan-portfolio/src/components/layout/Navbar.tsx`

**Interfaces:**
- Consumes: Framer Motion `motion.span` with `layoutId="active-nav-pill"`
- Enhances: Desktop navigation items

- [ ] **Step 1: Update desktop navigation in `Navbar.tsx`**
  Add a smooth floating glass pill background behind the active link using `motion.span` with `layoutId="active-nav-pill"` and spring transition `{ type: "spring", stiffness: 380, damping: 30 }`.
- [ ] **Step 2: Verify active section highlighting and smooth gliding transition**
  Verify that scrolling or clicking tabs glides the pill smoothly rather than abruptly toggling classnames.
- [ ] **Step 3: Run build check**
  Run `npm run build` in `Athavan-portfolio`.

---

### Task 3: Add Spotlight Cursor-Tracking to Project Cards

**Files:**
- Modify: `Athavan-portfolio/src/components/projects/ProjectCard.tsx`

**Interfaces:**
- Adds: Mouse position tracking (`--mouse-x`, `--mouse-y`) and radial spotlight overlay

- [ ] **Step 1: Add pointer tracking handler to `ProjectCard.tsx`**
  Compute relative mouse coordinates `(clientX - left, clientY - top)` and set CSS custom properties on the card container.
- [ ] **Step 2: Add radial gradient spotlight layer to card container**
  Add a subtle dynamic radial highlight (`radial-gradient(350px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(59, 130, 246, 0.08), transparent 80%)`) that moves with the cursor.
- [ ] **Step 3: Run build check**
  Run `npm run build` in `Athavan-portfolio`.

---

### Task 4: Add Animated "Step Path" Connecting Line to Systems Methodology

**Files:**
- Modify: `Athavan-portfolio/src/components/architecture/HowIBuildSystems.tsx`

**Interfaces:**
- Adds: Animated progress connector connecting Step 01 to Step 05

- [ ] **Step 1: Enhance `HowIBuildSystems.tsx` with a vertical glowing step path**
  Add an interactive or animated progress connector line alongside the phase steps that tracks the active methodology step.
- [ ] **Step 2: Run build check and verify all components**
  Execute `npm run build` to confirm clean compilation across all modules.
