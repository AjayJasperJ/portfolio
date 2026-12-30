# Ajay Jasper J — Portfolio

A responsive, custom React + TypeScript portfolio powered by Vite. It presents Flutter client applications, public projects, reusable packages, experience, and contact information. All project artwork is illustrative; private client source code is not exposed.

## Run locally

Requires Node.js 22 and npm.

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
npm run preview
```

## Interactions and accessibility

- The interactive motion study uses Canvas 2D with drifting smoke particles and animated filaments. Move a mouse, drag with one finger, or pinch with two fingers to interact. Touch gestures are limited to the artwork; no camera or microphone is used.
- The page-wide smoke trail is enabled for fine pointers, and drawing stops when the trail dissipates. The hero loop does not draw offscreen or when the document is hidden.
- Pause or resume the animations using the field controls. The initial setting respects the visitor's reduced-motion preference. All navigation and project actions remain accessible when motion is disabled.
- Project filters run locally. App store links, public repositories, downloads, and private-source enquiry links are preserved.

## Content and components

- `src/data.ts` — project descriptions, categories, downloads, and public profile links.
- `src/App.tsx` — navigation, hero, skills, experience, and contact.
- `src/components/ProjectGallery.tsx` — filterable project collection.
- `src/components/MotionField.tsx` and `CursorSmoke.tsx` — canvas animations and pointer/touch effects.
- `src/portfolio.css` — design system and responsive layouts.
- `index.html` — search and social metadata.

## GitHub Pages

The existing `.github/workflows/publish.yml` builds pull requests, publishes pushes to `main`, and supports manual publishing via the Actions tab. It checks TypeScript, builds the production bundle, verifies the résumé and SEO files, and deploys to Pages. No authentication token is stored in the repository.

Live URL: https://ajayjasperj.github.io/portfolio/

Vite derives the base path and canonical URL from `GITHUB_REPOSITORY` during Actions builds so repository renames are supported. Local builds default to `/portfolio/`. For the first deployment, select **Settings → Pages → Build and deployment → Source → GitHub Actions** if not already enabled.

## License

Original portfolio code, design, and content are **Copyright © 2026 Ajay Jasper J. All rights reserved.** Reuse requires written permission, subject to applicable law and GitHub's Terms of Service. The published site may be viewed and the résumé may be downloaded or shared for recruitment and professional evaluation. Third-party components and client-owned materials retain their respective rights and licenses. See [LICENSE](LICENSE).
