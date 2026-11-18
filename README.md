# Aaron Kyle D. Efondo — Developer Portfolio

A modern, high-craft personal portfolio built for **Aaron Kyle D. Efondo** — Frontend & Full-Stack Developer and Information Technology scholar at Polytechnic University of the Philippines. Architected with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Motion, and Shadcn UI.

---

## 🌟 Key Features & Highlights

- **Senior Architecture & DRY Data Layer**: All profile data, projects, tech stacks, certifications, and contacts are decoupled into a strictly typed single source of truth at [`src/data/portfolio.ts`](src/data/portfolio.ts).
- **React 19 & Hydration Resilience**: Zero hydration mismatch errors using `useSyncExternalStore` for SSR-safe client-mounted state via [`src/hooks/use-mounted.ts`](src/hooks/use-mounted.ts).
- **Interactive Bento Grid Showcase**: High-impact project cards highlighting key architectural achievements, complete with deep-dive modal dialogs, tech pills, and source links.
- **Dynamic Dual Marquee**: Interactive skill matrix organized by domain (Languages, Frontend, Backend, Database, Tools) paired with a responsive dual-track marquee.
- **WCAG AA Accessibility**: High-contrast typography (>4.5:1 ratio), visible keyboard focus rings (`focus-visible:ring-2`), semantic HTML5 landmarks, and an accessible "Skip to content" link.
- **Embedded Resume System**: Direct download and preview access to Aaron Kyle's CV (`public/resume.pdf`) across all navigation surfaces.
- **Responsive Dark/Light Mode**: Seamless theme switching powered by `next-themes` and CSS color tokens without layout shifts.

---

## 🛠️ Tech Stack

### Core Framework & Runtime
- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict type-checking)
- **Runtime & UI Library**: [React 19](https://react.dev/)

### Styling & Design System
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Component Primitives**: [Shadcn UI](https://ui.shadcn.com/) / [@base-ui/react](https://base-ui.com/)
- **Icons**: [Lucide React](https://lucide.dev/) & Custom SVG Brand Icons

### Motion & Visual Craft
- **Animations**: [Motion](https://motion.dev/) (Framer Motion)
- **Craft Components**: Magic UI (BlurFade, Marquee, Particles)

### Forms & Validation
- **Form Management**: [React Hook Form](https://react-hook-form.com/)
- **Schema Validation**: [Zod](https://zod.dev/)

---

## 📂 Project Structure

```text
Portfolio/
├── public/
│   └── resume.pdf                 # Aaron Kyle's official CV
├── src/
│   ├── app/
│   │   ├── favicon.ico
│   │   ├── globals.css            # Tailwind v4 theme variables & tokens
│   │   ├── layout.tsx             # Root layout, fonts, and theme provider
│   │   ├── page.tsx               # Portfolio single-page layout
│   │   ├── robots.ts              # SEO crawler directives
│   │   └── sitemap.ts             # Static sitemap generator
│   ├── components/
│   │   ├── magicui/               # BlurFade, Marquee, Particles, AnimatedThemeToggler
│   │   ├── sections/              # Page sections (Hero, About, Skills, Projects, Certs, Contact)
│   │   ├── ui/                    # Shadcn UI base primitives (Button, Card, Dialog, Badge, etc.)
│   │   ├── footer.tsx             # Semantic footer with social links & year
│   │   ├── icons.tsx              # Custom SVG brand icons (GitHub, LinkedIn, X)
│   │   ├── navbar.tsx             # Sticky top navigation with mobile drawer & theme toggle
│   │   ├── theme-provider.tsx     # Next-themes client wrapper
│   │   └── theme-toggle.tsx       # Hydration-safe light/dark toggle
│   ├── data/
│   │   └── portfolio.ts           # Centralized portfolio data layer & TypeScript types
│   ├── hooks/
│   │   └── use-mounted.ts         # Hydration detection hook via useSyncExternalStore
│   └── lib/
│       └── utils.ts               # Class merging (clsx + tailwind-merge)
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18.18+ or 20+ installed
- npm, pnpm, or bun

### 1. Clone the Repository
```bash
git clone https://github.com/efondo-aaronkyle/Portfolio.git
cd Portfolio
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application with Hot Module Reloading.

### 4. Build for Production
```bash
npm run build
```
Generates an optimized static export / production bundle verifying zero lint errors, type safety, and static page prerendering.

### 5. Run Linter
```bash
npm run lint
```
Runs ESLint across the codebase ensuring zero warnings and strict formatting.

---

## 👨‍💻 Author

**Aaron Kyle D. Efondo**
- **Email**: [akyleefondo@gmail.com](mailto:akyleefondo@gmail.com)
- **GitHub**: [@efondo-aaronkyle](https://github.com/efondo-aaronkyle)
- **Institution**: Polytechnic University of the Philippines (Taguig Campus)
- **Location**: Taguig, Philippines • Open to Remote

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
