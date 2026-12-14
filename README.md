# Mohamed Ghazy — Portfolio

A bilingual Japanese/English portfolio built with React, strict TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide React and React Icons. Japanese and dark mode are the defaults. Preferences persist in localStorage, with graceful fallback when storage is blocked.

## Installation and development

Use a current Node.js release supported by Vite (Node 22.12+ or 24+ recommended).

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The project detail route is `/#/projects/yourguyinjapan`. Hash navigation works on static hosting without rewrite rules.

## Checks and production build

```sh
npm run typecheck
npm run lint
npm run build
npm run preview
```

`dist/` contains the production website. No backend or environment secrets are needed.

## Configuration

Edit `src/data/portfolio.ts`:

- `schoolName`: confirmed official school name; blank displays a confirmation note.
- `email`: public contact email only. Blank displays an honest contact availability note.
- `github`, `portfolioRepository`, `linkedin`: verified profile/repository URLs. Empty values hide links.
- `resume`: path to a **reviewed and redacted public PDF**, such as `/resume.pdf`. Put that file in `public/`. Empty values hide download controls. Never commit an unredacted resume.
- `siteUrl`: final canonical HTTPS origin, e.g. your confirmed domain. Blank omits canonical URL.
- `project.github`, `project.demo`: confirmed public project links; empty values hide links.
- `project.screenshots`: verified YourGuyInJapan demo screenshots under `public/projects/yourguyinjapan/`; replace only with real screens. The gallery supports keyboard navigation and an accessible modal. Demo data shown in the screenshots is fictional.

The YourGuyInJapan repository and GitHub profile are set to the URLs verified from the project source checkout. `project.demo`, `linkedin`, `resume`, and `siteUrl` remain blank and their controls stay hidden until configured. Skills show whether a technology is used in the showcased project or listed as study use; these labels do not imply proficiency levels.

The case study separates flows confirmed in the README/source from Stripe test-only and production-unverified features. It describes a shared codebase without assigning ownership. The screenshots and security summary describe a local prototype, not a production service.

Edit Japanese and English copy in `src/locales/index.ts`. Feature status, architecture, evidence and limitations in the YourGuyInJapan case study are sourced from its README and source; re-verify them whenever that application changes.

Styling lives in `src/index.css` (theme tokens, resets, Tailwind import) and `src/App.css` (responsive layouts). Reusable UI primitives are in `src/components/ui.tsx`; technology icons are in `src/components/TechIcon.tsx`. Local system fonts avoid external font requests. No stock or personal images are used.

## Deploy to Vercel

This is a static Vite site. The checked-in `vercel.json` sets the build command to `npm run build`, the output directory to `dist`, and install to `npm ci`. No server functions, environment variables, paid API, or rewrite rules are required: the project detail view uses a URL hash, which stays client-side. Public screenshots are served from `public/`.

Import the portfolio repository into Vercel, keep the project root at the repository root, and use the detected Vite framework with these values:

- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm ci`

The Vercel Hobby plan is free for personal, non-commercial projects. Confirm that use still fits the current plan terms before connecting a domain. After the final Vercel domain is assigned, set `siteUrl` in `src/data/portfolio.ts` and update the canonical and social-preview URL metadata if you add an approved public preview image. No deployment has been performed.

Before public release, configure the final domain in `siteUrl`, add an absolute `og:url` in `index.html`, and optionally add an absolute `og:image` URL for a real, approved social preview. Static Japanese Open Graph metadata is included; client-side titles/descriptions switch by language and page. Hash routes share the homepage's initial social preview because crawlers generally do not execute route JavaScript. Use prerendered path-based routes if independent project social previews or full multilingual indexing become requirements.

## Accessibility and privacy

Semantic landmarks, labelled navigation controls, visible keyboard focus, skip navigation, reduced-motion support, responsive layouts and text-based status labels are included. The mobile menu closes with Escape or after navigation. No analytics or tracking are configured. Do not add a home address, telephone number, date of birth, customer data, credentials or an unredacted resume.

## Awaiting confirmation

- LinkedIn URL, reviewed/redacted resume, live demo URL and portfolio domain remain unconfigured.
- Project screenshots are real local-demo captures with fictional demo data. Confirm approval to publish those captures before public deployment.
