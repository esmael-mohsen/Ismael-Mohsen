# Design Direction: Premium Dark Tech Style

This document defines the visual standards, animations, and typography tokens.

---

## 🎨 Palette (OKLCH Tokens)
- **Background**: `oklch(0.04 0.01 220)` - Deep space navy/zinc-950.
- **Foreground**: `oklch(0.97 0.01 220)` - Clean soft white text.
- **Primary Accent (Cyan)**: `oklch(0.72 0.17 195)` - Electric Cyan text overlays.
- **Secondary Accent (Purple)**: `oklch(0.55 0.22 290)` - Dark electric purple/violet gradients.
- **Borders / Grids**: `oklch(0.20 0.02 220 / 0.45)` - Translucent glass stroke borders.

---

## ✍️ Typography
- **Core Font**: **Geist Sans** (loaded from Next.js google optimizer variables).
- **Code/Mono**: **Geist Mono** for folders, architecture diagrams, and variables.
- **Accents**: Neon glows and text gradient utilities (`text-gradient-cyan-purple`).

---

## 🧪 Interactive Effects
1. **Glassmorphism (`.glass-card`)**:
   - Backdrop-filter blur: `blur(16px)`
   - Soft translucent background gradients.
2. **Cyber Grids (`.cyber-grid`)**:
   - Subtle background grid lines with center mask fades.
3. **Motion Curves**:
   - Animations respect `prefers-reduced-motion` settings.
   - Transitions run using `cubic-bezier(0.16, 1, 0.3, 1)`.
