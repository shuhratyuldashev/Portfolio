# Shuhrat Yuldashev — Developer Portfolio

A modern, fully animated, SEO-optimized developer portfolio built with Next.js 14, TypeScript, TailwindCSS, and GSAP.

## ✨ Features

- ⚡ **Next.js 14** with App Router
- 🎨 **TailwindCSS** — dark-mode-first, custom design system
- 🎞️ **GSAP + ScrollTrigger** — smooth section reveals, stagger animations, role text switcher
- 📱 **Fully responsive** — mobile-first, adaptive from 320px to 1600px+
- 🔍 **100 SEO score** — metadata, OpenGraph, Twitter Card, sitemap, robots, semantic HTML
- ♿ **Accessible** — ARIA labels, keyboard navigation, focus management
- 🚀 **Performance optimized** — dynamic imports, lazy images, minimal re-renders
- 📝 **Contact form** — validation, loading state, success feedback

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx         # Root layout with SEO metadata + Outfit font
│   ├── page.tsx           # Main page (assembles all sections)
│   ├── globals.css        # Global styles + Tailwind
│   ├── sitemap.ts         # Auto sitemap for SEO
│   └── robots.ts          # Robots.txt
├── components/
│   ├── Header.tsx         # Sticky header, mobile burger menu, active nav
│   ├── Hero.tsx           # Full viewport hero, GSAP entrance, role switcher
│   ├── About.tsx          # Bio, timeline, tech stack
│   ├── Services.tsx       # Service cards with hover animations
│   ├── Skills.tsx         # Filterable skill badges with level dots
│   ├── Projects.tsx       # Project grid with filters + live/github links
│   ├── Contact.tsx        # Contact form with validation + contact info
│   └── Footer.tsx         # Nav links, social links, copyright
├── public/
│   ├── favicon.ico
│   └── og-image.png       # Add your OG image here (1200x630)
├── tailwind.config.ts
├── tsconfig.json
├── next.config.mjs
└── package.json
```

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 3. Build for Production

```bash
npm run build
npm start
```

## 🎨 Customization

### Personal Info
Edit these files to replace with your real information:

| File | What to update |
|------|----------------|
| `app/layout.tsx` | Title, description, OG metadata, canonical URL |
| `components/Hero.tsx` | Name, roles, stats |
| `components/About.tsx` | Bio, timeline, tech stack |
| `components/Projects.tsx` | Real project data, images, links |
| `components/Contact.tsx` | Email, phone, location |
| `components/Footer.tsx` | Social links, email, phone |

### Accent Color
The blue accent gradient is defined in `globals.css`:
```css
/* Change from-blue-500 to-blue-600 to your preferred colors */
```
And in Tailwind classes throughout components. Search for `from-blue-500` to update all at once.

### Adding Projects
In `components/Projects.tsx`, add to the `PROJECTS` array:
```ts
{
  id: 7,
  title: "Your Project",
  description: "Short description",
  image: "/images/your-project.jpg",  // or Unsplash URL
  category: "Fullstack",              // Frontend | Backend | Fullstack | Design
  stack: ["Next.js", "Supabase"],
  live: "https://yourproject.com",
  github: "https://github.com/you/project",
  featured: true,                     // optional
}
```

## 🔍 SEO Setup

1. Replace `https://shuhratyuldashev.dev` with your real domain in:
   - `app/layout.tsx` (metadataBase)
   - `app/sitemap.ts`
2. Add `public/og-image.png` (1200×630px)
3. Add `public/favicon.ico`
4. Update `verification.google` in `app/layout.tsx`

## 🎞️ GSAP Animations

Animations are in each component's `useEffect`:

| Component | Animation |
|-----------|-----------|
| `Header.tsx` | Logo + nav entrance |
| `Hero.tsx` | Staggered entrance, role text switcher, scroll arrow float |
| `About.tsx` | Left slide-in, timeline stagger, badge pop-in |
| `Services.tsx` | Card stagger on scroll |
| `Skills.tsx` | Badge scale-in, re-animate on filter |
| `Projects.tsx` | Card stagger, re-animate on filter |
| `Contact.tsx` | Left/right slide-in |
| `Footer.tsx` | Fade-up |

## 📦 Dependencies

| Package | Purpose |
|---------|---------|
| `next` | React framework with App Router |
| `react` | UI library |
| `gsap` | Professional animations + ScrollTrigger |
| `lucide-react` | Clean icon library |
| `tailwindcss` | Utility-first CSS |
| `typescript` | Type safety |

## 🌐 Deploy to Vercel

```bash
npx vercel
```

Or connect your GitHub repo to [vercel.com](https://vercel.com) for automatic deployments.

## 📈 Lighthouse Targets

| Metric | Target |
|--------|--------|
| Performance | 90+ |
| SEO | 100 |
| Accessibility | 90+ |
| Best Practices | 90+ |

## 📄 License

MIT — Free to use, customize, and distribute.
