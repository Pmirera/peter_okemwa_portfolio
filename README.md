# Peter Okemwa Portfolio

A personal portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- lucide-react
- Vercel Analytics

## Prerequisites

- Node.js 18+
- pnpm

## Local Development

1. Install dependencies:

```bash
pnpm install
```

2. Start the development server:

```bash
pnpm dev
```

3. Open the app in your browser:

```text
http://localhost:3000
```

## Production Build

```bash
pnpm build
```

To run the production build locally:

```bash
pnpm start
```

## Project Structure

```text
app/
  about/
  contact/
  projects/
  quote/
  services/
  globals.css
  layout.tsx
  page.tsx
components/
  site.tsx
  theme-provider.tsx
  theme-toggle.tsx
lib/
  utils.ts
public/
  ...static assets
```

## Deployment

This project is configured for deployment on Vercel.

1. Push the project to GitHub.
2. Import the repo into Vercel.
3. Use the default Next.js settings.
4. Deploy.

## Notes

- The portfolio includes a homepage, about page, services, projects, quote form, and contact section.
- The resume CTA currently points to `/resume.pdf` in the public folder.
- Replace the placeholder image and resume file with your real assets before publishing.

## License

This project is for personal portfolio use.
