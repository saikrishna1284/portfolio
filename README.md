# Govada Sai Krishna Portfolio

Premium developer portfolio for **Govada Sai Krishna**, a Java Backend and Full-Stack Developer focused on Spring Boot, React, PostgreSQL, IoT integrations, MQTT, Docker, cloud deployment, security, and production troubleshooting.

## Features

- React, TypeScript, Vite, Tailwind CSS, Framer Motion, React Router, Lucide icons
- Dark, light, and system theme modes with localStorage persistence
- Recruiter and client viewing modes with section priority changes
- Sticky navigation, active-section highlighting, scroll progress, mobile quick navigation
- Ctrl + K command palette
- Premium hero with developer system dashboard, status cards, terminal messages, and system flow
- Searchable and filterable project case studies
- Project modals with problem, solution, role, architecture, security, database, deployment, challenges, outcomes, and lessons
- Freelance services and delivery workflow
- Architecture workflow and interactive system cards
- Contact form with validation, anti-spam honeypot, mailto fallback, and copy-email action
- Resume buttons in navigation, hero, about, contact, and footer
- SEO metadata, JSON-LD Person/SoftwareDeveloper schema, sitemap, robots.txt, favicon, and 404 fallback
- GitHub Pages, Vercel, and Netlify deployment configuration

## Screenshots

Add screenshots after deployment or local preview:

```text
public/screenshots/dark-home.png
public/screenshots/light-projects.png
```

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
```

## Local Setup

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually:

```text
http://localhost:5173/
```

## Environment Variables

The site works without environment variables because the contact form uses a mailto fallback.

Optional future integrations:

```text
VITE_FORMSPREE_ENDPOINT=
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

## Project Structure

```text
src/
  components/
    common/
    layout/
    sections/
    ui/
  data/
    config.ts
    experience.ts
    projects.ts
    services.ts
    skills.ts
  hooks/
  pages/
  types/
  utils/
```

## Customization

- Profile and social links: `src/data/config.ts`
- Projects and case studies: `src/data/projects.ts`
- Skills and architecture cards: `src/data/skills.ts`
- Experience: `src/data/experience.ts`
- Services: `src/data/services.ts`

## Resume Replacement

Primary resume path:

```text
public/Govada-Sai-Krishna-Resume.pdf
```

This project also keeps a compatibility copy:

```text
public/SaiKrishna_Govada_Resume.pdf
```

Replace the primary PDF with the final resume and keep the filename unchanged.

## Contact Form Setup

The current form validates input, blocks simple spam through a hidden honeypot field, and opens the visitor's email client.

To switch to Formspree or EmailJS later, update `src/components/common/ContactForm.tsx` and keep the mailto fallback for reliability.

## Theme System

Theme preferences:

- `system`
- `dark`
- `light`

The selected value is stored in localStorage under:

```text
gsk-theme
```

## Recruiter and Client Modes

The mode selector changes section priority without hiding important content.

- Recruiter mode emphasizes experience, projects, skills, resume, education, and GitHub.
- Client mode emphasizes services, delivery workflow, project outcomes, architecture, and contact.

The selected value is stored in localStorage under:

```text
gsk-view-mode
```

## Command Palette

Open with:

```text
Ctrl + K
```

Available actions include projects, resume, GitHub, LinkedIn, contact, theme switching, mode switching, services, and copy email.

## GitHub Pages Deployment

Repository:

```text
https://github.com/saikrishna1284/portfolio
```

Expected URL:

```text
https://saikrishna1284.github.io/portfolio/
```

The workflow is located at:

```text
.github/workflows/deploy.yml
```

It runs on pushes to `main` and builds with:

```text
VITE_BASE_PATH=/portfolio/
```

## Vercel Deployment

- Build command: `npm run build`
- Output directory: `dist`
- SPA fallback is configured in `vercel.json`

## Netlify Deployment

- Build command: `npm run build`
- Publish directory: `dist`
- SPA fallback is configured in `netlify.toml`

## Custom Domain

Possible domains:

```text
saikrishnadev.com
govadasaikrishna.dev
saikrishna.codes
```

After selecting a domain, update:

- `src/data/config.ts`
- `index.html`
- `public/sitemap.xml`
- `public/robots.txt`

## Troubleshooting

If local changes do not appear, stop and restart Vite:

```bash
npm run dev
```

If GitHub Pages links do not resolve, confirm the repository name is `portfolio` or update `VITE_BASE_PATH` in `.github/workflows/deploy.yml`.
