# 🎯 Mohit Gupta — Portfolio Website

> A stunning, fully configurable Next.js 14 portfolio website with 3D animations, glassmorphism UI, and optimized for freelancing lead generation.

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18-blue?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-pink?style=flat-square&logo=framer)](https://www.framer.com/motion/)
[![Three.js](https://img.shields.io/badge/Three.js-r162-black?style=flat-square&logo=three.js)](https://threejs.org/)
[![Deploy Status](https://img.shields.io/badge/Deploy-Vercel-black?style=flat-square&logo=vercel)](https://vercel.com/)

## ✨ Features

- **🎨 Modern Design** — Glassmorphism UI, gradient text, smooth animations
- **🌌 3D Background** — Three.js powered floating orbs, code particles, and geometric shapes
- **📱 Fully Responsive** — Mobile-first, works on all devices
- **⚡ Performance Optimized** — Static generation, lazy loading, optimized fonts
- **🎭 Smooth Animations** — Framer Motion page transitions, scroll animations, hover effects
- **🔧 Fully Configurable** — All content in a single `config.ts` file — no code changes needed!
- **♿ Accessible** — Semantic HTML, ARIA labels, keyboard navigation, reduced motion support
- **🌙 Dark Mode** — Beautiful dark theme with CSS custom properties
- **📊 SEO Ready** — Open Graph, Twitter Cards, JSON-LD structured data

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/mgupt1802/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

### Build for Production

```bash
# Build static site
npm run build

# Preview production build
npm run start
```

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/mgupt1802/portfolio)

Or deploy manually:
```bash
npm i -g vercel
vercel --prod
```

### Deploy to GitHub Pages

```bash
# Build and deploy
npm run deploy
```

## 🎨 Customization Guide

### The Config File

All portfolio content is centralized in `src/lib/config.ts`. **You never need to touch component code!**

```typescript
// src/lib/config.ts
export const config = {
  personal: {
    name: 'Your Name',
    title: 'Your Title',
    subtitle: 'Your Subtitle',
    email: 'your@email.com',
    // ... all personal info
  },
  about: { /* about section data */ },
  skills: { /* skills categories & levels */ },
  experience: [ /* work history */ ],
  projects: { /* projects with links */ },
  contact: { /* contact form & info */ },
  footer: { /* footer content */ },
  nav: { /* navigation links */ },
  seo: { /* meta tags */ },
}
```

### Updating Your Information

1. **Personal Info** — Edit `config.personal`
2. **About Section** — Edit `config.about`
3. **Skills** — Edit `config.skills.categories` and `config.skills.exploring`
4. **Experience** — Edit `config.experience` array
5. **Projects** — Edit `config.projects.items` array
6. **Contact Form** — Edit `config.contact`
7. **Footer** — Edit `config.footer`
8. **SEO** — Edit `config.seo`

### Adding a New Project

```typescript
{
  title: 'Project Name',
  description: 'Detailed description...',
  tech: ['Tech1', 'Tech2', 'Tech3'],
  category: 'AI Engineering', // Must match filterCategories
  github: 'https://github.com/username/repo',
  demo: 'https://live-demo.com', // Optional - puts project higher in list
  featured: true, // Shows "Featured" badge
  highlights: ['Highlight 1', 'Highlight 2'],
}
```

### Adding a New Skill Category

```typescript
{
  category: 'New Category',
  icon: '🎯',
  color: 'from-blue-500 to-cyan-500', // Tailwind gradient
  skills: [
    { name: 'Skill Name', proficiency: 90 },
    // ...
  ],
}
```

## 📁 Project Structure

```
portfolio/
├── public/
│   ├── favicon.svg
│   └── site.webmanifest
├── src/
│   ├── app/
│   │   ├── globals.css        # Global styles, animations, glassmorphism
│   │   ├── layout.tsx         # Root layout with SEO metadata
│   │   └── page.tsx           # Main page composing all sections
│   ├── components/
│   │   ├── About.tsx          # About section with skills bars
│   │   ├── BackgroundEffects.tsx  # Three.js 3D background
│   │   ├── Contact.tsx        # Contact form + info
│   │   ├── Experience.tsx     # Timeline experience
│   │   ├── Footer.tsx         # Footer with links
│   │   ├── Hero.tsx           # Hero with rotating roles
│   │   ├── Navigation.tsx     # Responsive nav with scroll spy
│   │   ├── Projects.tsx       # Filterable projects grid
│   │   ├── ScrollProgress.tsx # Top scroll indicator
│   │   └── Skills.tsx         # Skills grid with proficiency bars
│   └── lib/
│       ├── config.ts          # 🎯 SINGLE SOURCE OF TRUTH
│       └── utils.ts           # Utility functions (cn, etc.)
├── .claude/
│   └── launch.json            # Dev server config
├── tailwind.config.ts         # Tailwind + custom theme
├── tsconfig.json              # TypeScript config
├── next.config.js             # Next.js config (static export)
├── package.json
└── README.md
```

## 🛠️ Tech Stack

| Category | Technologies |
|----------|--------------|
| **Framework** | Next.js 14 (App Router), React 18 |
| **Styling** | Tailwind CSS, CSS Variables |
| **Animations** | Framer Motion |
| **3D Graphics** | Three.js, React Three Fiber, Drei |
| **Language** | TypeScript |
| **Icons** | Lucide React, Emoji |
| **Deployment** | Vercel, GitHub Pages |
| **Linting** | ESLint, Prettier |

## 🎯 Key Components

### BackgroundEffects.tsx
Three.js scene with:
- Floating gradient orbs with mouse parallax
- Animated code particles
- Rotating geometric shapes (torus, octahedron, icosahedron)
- Grid floor with perspective
- Performance optimized with `requestAnimationFrame`

### Hero.tsx
- Rotating role titles with typewriter effect
- Animated statistics counters
- CTA buttons with hover animations
- Floating decorative elements

### Projects.tsx
- Category filter tabs
- Featured badge system
- Demo links prioritized in sorting
- GitHub + Live Demo buttons
- Hover glow effects

### Navigation.tsx
- Scroll spy active section highlighting
- Mobile hamburger menu with animation
- Smooth scroll to sections
- Backdrop blur on scroll

## 📝 Configuration Reference

### Personal Object
```typescript
personal: {
  name: string,
  title: string,
  subtitle: string,
  location: string,
  email: string,
  phone: string,
  linkedin: string,
  github: string,
  portfolio: string,
  summary: string,        // Used in About header
  availability: string,   // Banner text
}
```

### Project Object
```typescript
{
  title: string,
  description: string,
  tech: string[],
  category: string,       // Must match filterCategories
  github: string,
  demo?: string,          // Optional live demo URL
  featured: boolean,
  highlights: string[],
}
```

### Experience Object
```typescript
{
  role: string,
  company: string,
  period: string,
  location: string,
  description: string,
  achievements: string[],
  tech: string[],
  type: 'full-time' | 'contract',
}
```

### Skill Object
```typescript
{
  name: string,
  proficiency: number,    // 0-100
}
```

## 🎨 Theming

Colors are defined in `tailwind.config.ts` using CSS variables. Primary colors:

```css
:root {
  --color-primary: #6366f1;    /* Indigo */
  --color-accent: #ec4899;     /* Pink */
  --color-background: #030712; /* Zinc 950 */
}
```

To customize, edit `tailwind.config.ts` and the CSS variables in `globals.css`.

## 📱 Responsive Breakpoints

| Breakpoint | Width | Usage |
|------------|-------|-------|
| `sm` | 640px | Tablets |
| `md` | 768px | Small laptops |
| `lg` | 1024px | Desktops |
| `xl` | 1280px | Large screens |

## ♿ Accessibility

- Semantic HTML5 elements
- ARIA labels on interactive elements
- Focus visible states
- Keyboard navigation support
- `prefers-reduced-motion` respected
- Color contrast ratios WCAG AA compliant
- Alt text for all decorative elements

## 🚀 Performance

- **Static Generation** — All pages pre-rendered at build time
- **Code Splitting** — Automatic per-route
- **Font Optimization** — `next/font` with `display: swap`
- **Image Optimization** — Three.js canvas (no images)
- **Bundle Size** — ~155KB first load JS

## 📦 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import in Vercel
3. Deploy — zero config needed

### GitHub Pages

```bash
# In package.json, ensure:
"scripts": {
  "deploy": "npm run build && touch out/.nojekyll && gh-pages -d out"
}

# Run
npm run deploy
```

### Netlify

```bash
# Build command: npm run build
# Publish directory: out
# Add _redirects file for SPA routing
```

## 🤝 Contributing

This is a personal portfolio, but if you want to use it as a template:

1. Fork the repository
2. Update `src/lib/config.ts` with your info
3. Customize colors in `tailwind.config.ts`
4. Deploy!

## 📄 License

MIT License — Feel free to use as a template for your own portfolio!

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) — The React Framework
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS
- [Framer Motion](https://www.framer.com/motion/) — Animation library
- [Three.js](https://threejs.org/) — 3D graphics
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) — React renderer for Three.js
- [Lucide Icons](https://lucide.dev/) — Beautiful icons

## 📞 Contact

**Mohit Gupta** — Software Engineer Lead
- 📧 Email: [mgupt1802@gmail.com](mailto:mgupt1802@gmail.com)
- 💼 LinkedIn: [linkedin.com/in/guptamohit004](https://linkedin.com/in/guptamohit004)
- 🐙 GitHub: [github.com/mgupt1802](https://github.com/mgupt1802)
- 🌐 Portfolio: [portfolio-gamma.vercel.app](https://portfolio-gamma.vercel.app)

---

<p align="center">
  Built with ❤️ using Next.js, Tailwind CSS & Framer Motion
</p>
<p align="center">
  <a href="https://github.com/mgupt1802/portfolio">⭐ Star this repo</a> •
  <a href="https://github.com/mgupt1802/portfolio/fork">🍴 Fork as template</a> •
  <a href="https://github.com/mgupt1802/portfolio/issues">🐛 Report bug</a>
</p>