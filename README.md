# Let's Salad

Modern Next.js frontend with **App Router**, **TypeScript**, **Tailwind CSS**, **Lucide React**, **Framer Motion**, and **tsParticles**. Futuristic UI with glassmorphism.

## Stack

- **Next.js** (latest) – App Router
- **TypeScript**
- **Tailwind CSS** v4
- **Lucide React** – icons
- **Framer Motion** – animations
- **@tsparticles/react** + **@tsparticles/slim** – particle background
- **ESLint** + **Prettier**

## Project structure

```
src/
├── app/                 # App Router (layout, page, globals.css)
├── components/
│   ├── layout/          # Header, Footer, etc.
│   ├── ui/              # Reusable UI (GlassCard, etc.)
│   └── ParticleBackground/
├── lib/
│   └── utils.ts         # cn() and helpers
```

Imports use the **`@/`** alias (e.g. `@/components/ui`, `@/lib/utils`).

## Scripts

| Command        | Description              |
|----------------|--------------------------|
| `npm run dev`  | Start dev server         |
| `npm run build`| Production build         |
| `npm run start`| Start production server  |
| `npm run lint` | Run ESLint               |
| `npm run lint:fix` | ESLint with auto-fix |
| `npm run format`    | Format with Prettier |
| `npm run format:check` | Check formatting    |

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
