# Frontend Portfolio

A multi-page portfolio for a frontend engineer, built with **React 18 + TypeScript + Vite + React Router** and hand-written CSS (no UI library).

## Run it

```powershell
npm install
npm run dev
```

The site opens at http://localhost:5173.

| Command             | What it does                                  |
| ------------------- | --------------------------------------------- |
| `npm run dev`       | Dev server with hot reload, opens the browser |
| `npm run build`     | Type-checks and builds to `dist/`             |
| `npm run preview`   | Serves the production build locally           |
| `npm run typecheck` | TypeScript check only                         |

## Make it yours

All content lives in `src/data/`. You never need to touch components to personalise it:

- `profile.ts` - name, role, email, socials, stats, skills, tech stack
- `projects.ts` - projects and their case studies (challenge, decision, trade-off, outcome)
- `content.ts` - work experience, education, testimonials and blog posts

Sections with no data hide themselves: the Blog page, skills, education, testimonials, the tech-stack strip (needs 6+ items) and the contact form (needs `email`). Fill in the data to bring them back.

Theme colours are CSS variables at the top of `src/styles/global.css` (dark and light sets).

## Pages

| Route              | Page                                                          |
| ------------------ | ------------------------------------------------------------- |
| `/`                | Home: interactive hero, stats, featured work, latest articles |
| `/about`           | Bio, animated skill meters, working principles                |
| `/projects`        | Filterable + searchable project grid (state kept in the URL)  |
| `/projects/:slug`  | Case study with metrics and prev/next navigation              |
| `/experience`      | Career timeline, education, testimonial carousel              |
| `/blog`, `/blog/:slug` | Articles with tag filters                                 |
| `/contact`         | Validated contact form with draft autosave, FAQ               |

## Frontend features on show

- **Command palette** (`Ctrl/Cmd + K`): fuzzy search across pages, projects and articles, full keyboard support
- **Dark / light theme**: system preference by default, persisted, no flash on load, View Transitions cross-fade
- **Interactive canvas hero**: particle constellation that reacts to the cursor and pauses off-screen
- **3D tilt + spotlight cards** driven by CSS variables (no React re-renders on mouse move)
- **Sliding nav indicator**, auto-hiding glass navbar, scroll progress bar, cursor glow
- **Scroll-reveal animations**, count-up stats, typewriter headline with no layout shift
- **Accessible**: skip link, semantic landmarks, focus-visible styles, ARIA on dialog/listbox/carousel, live regions, `prefers-reduced-motion` respected everywhere
- **Responsive** down to 320px with a full-screen mobile menu
- Generated project preview art, so no image assets are needed

## Contact form email

Messages are emailed straight to the inbox by the Vercel Function in `api/contact.ts`, using [Resend](https://resend.com).

1. Sign up at resend.com with the email address that should receive messages, then create an API key.
2. In Vercel, open **Project → Settings → Environment Variables**, add `RESEND_API_KEY`, then redeploy.
3. For local testing, copy `.env.example` to `.env.local` and fill in the key; `npm run dev` serves `/api/contact` too.

Optional variables: `CONTACT_TO_EMAIL` (recipient) and `CONTACT_FROM_EMAIL` (needs a domain verified in Resend; the default shared sender only delivers to your own Resend account email). Replying to a message replies to the visitor.
