# BotLeague — Robotics Competition Landing Page

A pixel-inspired, fully responsive, dark futuristic robotics competition
landing page built with **React 18 + TypeScript + Tailwind CSS + Vite**.

Original implementation — same layout, hierarchy and premium feel as the
reference, with its own name/branding ("BotLeague") and handcrafted content.

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Framer Motion (subtle animations only)
- React Icons

No backend, no database, no auth, no APIs — 100% frontend.

## Getting Started

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

### Build for production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  components/       Section components (Navbar, Hero, Competitions, ...)
  components/ui/    Reusable UI primitives (Button, Card, Badge, Input, ...)
  pages/Home.tsx     Assembles all sections
  types/             Shared TypeScript interfaces
  App.tsx / main.tsx Entry points
```

## Sections

Navbar → Hero → Competitions & Events → User Journey → About → Categories →
Competition Disciplines → League Benefits → Join the Ecosystem → Sponsors →
Footer.

## Theme

| Token            | Value                    |
|------------------|---------------------------|
| Background       | `#090909`                |
| Secondary bg     | `#111111`                |
| Card             | `#171717`                |
| Border           | `rgba(255,255,255,.08)`  |
| Accent (red)     | `#ff4b4b`                |
| Accent (blue)    | `#4F8DFF`                |
| Heading font     | Orbitron                 |
| Body font        | Inter                    |

Fully responsive from 320px mobile up through 4K desktop, with a sticky
transparent-to-solid navbar, animated mobile drawer, and scroll/hover-based
Framer Motion micro-interactions throughout.
