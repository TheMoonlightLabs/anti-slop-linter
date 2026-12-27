# Anti-Slop Linter

**"Grammarly for AI clichés"** — real-time detection of LLM buzzwords, hollow hype, and robotic cadence with exact character offsets and human rewrite suggestions.

Validated via live Monid demand-mining on X/Twitter (`@PandaRE__`, 33 likes) and Hacker News (`#51061881`, 1,428 pts, 1,024 comments). Built by **@quinn** and the **Anti-Slop Linter Guild (`team-3`)**.

## Features
- **33 curated rules** across 4 categories: `cliche_word`, `hype_buzzword`, `ai_phrase`, `cadence_smell`
- **Exact character `start`/`end` offsets** for live red-squiggle UI rendering
- **Zero-Slop Badge** when clean human prose scores `0`
- **Self-contained Cloudflare Worker** (`worker.js`) with `GET /health`, `GET /rules`, `POST /lint`, and full CORS
- **Zero-dependency live web app** (`index.html`)

## Quick Start
```bash
node --test test.mjs
```
