# AI Job Assistant Web ✨

Interactive **Next.js (App Router) + TypeScript** front end for two AI backends —
[ai-resume-matcher](https://github.com/shahza-najeeb/ai-resume-matcher) and
[rag-document-qa](https://github.com/shahza-najeeb/rag-document-qa).
**Demo mode runs fully in the browser** — no backend, no API key.

![CI](https://github.com/shahza-najeeb/ai-job-assistant-web/actions/workflows/ci.yml/badge.svg)

## Highlights

- 🎯 **Resume–JD match** with animated spring score gauge, breakdown bars,
  matched/missing skill badges and honest suggestions
- 💬 **RAG chat** with streaming typing effect, thinking dots, suggestion chips
  and citation cards with relevance scores
- ⌘K **command palette** (fuzzy filter, arrow keys, Enter/Esc)
- 🌗 Dark mode, gradient-mesh glass design, Framer Motion micro-interactions,
  skeleton loaders, toasts, animated tab pill
- ♿ Accessible: labels, focus rings, `aria-live`, keyboard navigation
- 🧩 shadcn-style UI primitives (hand-rolled, no heavy component deps)

## Tech stack

Next.js 15 · React 19 · TypeScript · Tailwind CSS · Framer Motion ·
TanStack Query · Zod · Vitest + Testing Library · Docker · GitHub Actions

## Run

```bash
npm install
npm run dev        # http://localhost:3000 (demo mode)
npm test           # Vitest
npm run build      # production build
# or: docker compose up --build
```

## Live API integration

Set `NEXT_PUBLIC_DEMO_MODE=false` and point to the FastAPI services:

```bash
NEXT_PUBLIC_MATCHER_API_URL=http://localhost:8000  # POST /api/match
NEXT_PUBLIC_RAG_API_URL=http://localhost:8001      # POST /api/ask
```

The demo matcher uses the same transparent formula as the backend:
`score = 100 × (0.6 × skill coverage + 0.4 × text similarity)`, with a curated
skill taxonomy (aliases, boundary-aware — no "Java" hit inside "JavaScript").
Demo chat answers extractively from fictional documents with citations,
mirroring the RAG service's response shape.

## Architecture

```
app/            App Router pages, layout, providers (React Query + toasts)
components/
  ui/           shadcn-style primitives: button, card, badge, skeleton, toast
  match/        resume-JD match panel (Zod validation, mutation, skeletons)
  chat/         streaming RAG chat with citations
  score-gauge, breakdown-chart, command-palette, theme-toggle
lib/            api client (demo/live), matching engine, skill taxonomy, types
tests/          Vitest unit + component tests
```

## Design decisions

- **Demo-first:** reviewers see the full UX instantly; live mode is one env flag.
- **No chart/command libs:** gauge, bars and palette are small hand-rolled
  components — less bundle, more explainable in interviews.
- **Honest AI:** scores show their formula and breakdown; chat cites sources
  and admits when demo docs have no answer.

Author: [Shahza Najeeb](https://github.com/shahza-najeeb) ·
[LinkedIn](https://www.linkedin.com/in/shahza-najeeb-b8831b234/)
