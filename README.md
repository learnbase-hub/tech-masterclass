# Learnspace — tutorials hub

A multi-technology tutorials platform with an AI learning workspace.

## Routes
- `/` — public catalog with category search and status filters
- `/learn` — AI workspace with courses, lessons, progress, bookmarks and revision
- `/auth/login`, `/auth/signup`, `/auth/forgot-password`, `/auth/reset-password` — optional learner authentication
- `/auth/callback` — Supabase OAuth and email callback

## Local setup
Use Node.js 20.9+:

```bash
npm ci
npm run build
npm run dev
```

Visit http://localhost:3000 and http://localhost:3000/learn.

## Authentication
Copy `.env.example` to `.env.local` and populate the URL and browser-safe anon key from your Supabase project. Configure its email and Google providers and allowed callback URL `http://localhost:3000/auth/callback/`. Never put the service-role key in client-side environment variables.

## Current scope and limitations
Eleven AI Fundamentals lessons are authored, each with a quick knowledge check. Other courses and topics are clearly marked as planned. Guests can browse freely. Bookmarks, notes and progress use browser local storage even for logged-in learners; cloud synchronization is not implemented yet. OAuth and email recovery require real Supabase configuration and manual end-to-end testing.

GitHub Actions runs the Next.js build on pushes and pull requests. Local visual QA, accessibility and production authentication testing still need to be performed.

## Content release 1

AI Fundamentals now includes four MDX lessons: Introduction, AI vs ML vs DL vs GenAI, Training and inference, and AI applications. The lesson viewer supports quick knowledge checks, notes, bookmarks and marking authored lessons complete. Remaining curriculum entries are still placeholders.

## Content standards

See [docs/LESSON_STANDARDS.md](docs/LESSON_STANDARDS.md). Every future lesson must include accurate explanations, accessible visuals, everyday and technical worked examples, a practical exercise with a solution, revision points, and a topic-specific assessment.

## Example-first lessons

The four AI Fundamentals lessons include worked examples, code snippets, expected results, practice prompts, and concrete applications. Examples use fictional or synthetic data; they are educational illustrations rather than production security logic.

## Expanded AI Fundamentals

Four additional authored topics cover data and features, learning approaches, responsible AI, and the AI project lifecycle. Each has structured learning outcomes, diagrams, worked examples, exercises with hidden solutions, a quiz and further-reading references.

## Foundation deep-dive

Added three deeper lessons about model prediction mechanics, evaluation metrics and the LLM generation process. These include interactive, synthetic learning labs and two explained knowledge-check questions per lesson.

## Introduction lesson visual benchmark

The first AI Fundamentals lesson is now a beginner-first, illustrated reference lesson with four dedicated SVG diagrams and an interactive AI-vs-ordinary-software practice activity. The visual lesson contains a step-by-step cat/dog training explanation, spam classification comparison, mobile photo pipeline, worked Python baseline, and accessible descriptions. The illustration components use local SVG (no third-party image hosts).

## Visual benchmark implementation

The Introduction lesson now includes illustrated everyday-use cards, cat/dog training and inference examples, a realistic fixed-keyword false-positive email example, a four-screen mobile AI walkthrough, vocabulary cards, an AI error example, a capabilities illustration, and a five-point visual recap. All illustrations are in-repository React/SVG components rather than external stock hotlinks. `LessonTable` now strips accidental empty outer columns created during earlier GFM conversion.

## Introduction clarity review

Added a beginner-friendly input→trained model→prediction→review concept flow, misconceptions about AI, a minimal AI/ML/DL/GenAI preview, and explicit distinctions between the model and the rest of a software product. Clarified that user feedback alone does not automatically retrain a model.

## GitHub Pages deployment

This project uses Next.js static export. The public site is intended to be served at
`https://learnbase-hub.github.io/tech-masterclass/`. To build locally with the same
path as production, run:

```bash
npm ci
NEXT_PUBLIC_BASE_PATH=/tech-masterclass npm run build
NEXT_PUBLIC_BASE_PATH=/tech-masterclass node scripts/check-static-export.mjs
```

The static site is written to `out/`. Serve that directory at the configured path;
`next start` is not applicable to static exports. For local development, omit
`NEXT_PUBLIC_BASE_PATH` and use `npm run dev`.

Under Settings → Pages, select GitHub Actions as the publishing source. The workflow
validates pushes to main and pull requests, but deploys only when a trusted maintainer
manually runs it against main. Restrict the github-pages deployment environment to
main. The workflow uses pinned actions, a lockfile, read-only build permissions
and a dedicated deployment job.

Authentication remains optional. For live authentication, configure the repository
Actions variables `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
with the project's HTTPS URL and browser-safe publishable/anon key only. These
values are embedded in the JavaScript bundle and are public, so never use a
service-role or secret key. Allow the exact callback URL
`https://learnbase-hub.github.io/tech-masterclass/auth/callback/` in Supabase
and set its Site URL to the published site. Review project policies and test
all sign-in and recovery flows before enabling live authentication.
The platform is not an access-control boundary for public learning content.

Progress, notes and bookmarks remain in local storage. Data saved under a
different website origin will not automatically transfer to the new site.
