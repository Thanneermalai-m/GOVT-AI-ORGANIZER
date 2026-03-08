## GovGuide AI – Intelligent Government Resource & Scheme Navigator

GovGuide AI is a full-stack Next.js application that helps Indian citizens, students, and professionals discover verified government websites, schemes, scholarships, and portals with smart filters and AI-style goal recommendations.

### Tech Stack

- **Framework**: Next.js (App Router, TypeScript)
- **Styling**: Tailwind CSS v4, custom glassmorphism theme
- **Animations**: Framer Motion
- **Theming**: `next-themes` (dark/light mode toggle)

### Core Features Implemented

- **Government directory**: Searchable, filterable listing of curated schemes and portals with:
  - Category, state, eligibility segment, popularity, and “closing soon” filters
  - A–Z explorer by scheme name
  - Glassmorphism-style cards with hover emphasis and responsive layout
- **AI-powered goal recommendations**:
  - Input **Goal** (e.g. *Enroll in NPTEL*) and **Role** (e.g. *Engineering student*)
  - Backend scoring using keyword + role-aware similarity over a structured dataset
  - Top 3–5 suggestions with human-readable explanations
- **UI/UX**:
  - Futuristic gradient background, glass cards, and soft shadows
  - Fully responsive layout (mobile → desktop)
  - Dark/light mode toggle in the top-right corner

### Local Development

```bash
npm install
npm run dev
```

Then open `http://localhost:3000` in your browser.

### Project Structure (high level)

- `src/app/page.tsx` – Landing page with hero, directory, and AI recommender panel
- `src/app/api/recommend/route.ts` – Goal/role recommendation API
- `src/data/schemes.ts` – Typed dataset of schemes/portals with metadata and tags
- `src/lib/recommend.ts` – Recommendation and explanation logic
- `src/components/directory-shell.tsx` – Directory UI, filters, A–Z explorer
- `src/components/ai-recommender.tsx` – Client-side AI goal form and results
- `src/components/theme-provider.tsx` / `theme-toggle.tsx` – Dark/light theming

### Deployment

The app is ready to deploy on any Next.js-compatible host (e.g. Vercel):

1. Push this project to a Git repository (GitHub, GitLab, etc.).
2. Create a new project on your host (e.g. Vercel) and connect the repo.
3. Use the default **build command** `npm run build` and **output directory** `.next`.
4. Set `NODE_ENV=production` for the production environment.

Since the current dataset is file-based (`src/data/schemes.ts`), no separate database is required. You can extend it or swap in a real database (Postgres, etc.) later while reusing the same filtering and recommendation logic.
