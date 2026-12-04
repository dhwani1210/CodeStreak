# Architecture

CodeStreak has three runtime parts and a separate content pipeline. Answer keys and the Supabase service key never reach the browser.

- **Client:** Next.js (React) web app, mobile-first and responsive, hosted on Vercel.
- **Server / API:** Next.js server routes check answers and update XP and streaks.
- **Storage:** Supabase (Postgres database + Auth) with Row Level Security on every table.
- **Content:** an AI drafts questions before launch, a teammate checks every answer key, then a seed script loads only approved questions. Nothing is generated live.

```mermaid
---
title: Answer keys and the service key never reach the browser
---
flowchart LR
  subgraph RUNTIME["Runtime"]
    direction LR
    BROWSER["Learner's browser<br/>phone or laptop"]
    NEXT["Next.js app on Vercel<br/>checks answers, streaks, XP"]
    SUPA["Supabase<br/>Postgres + Auth, RLS"]
  end
  subgraph PIPELINE["Content pipeline: before launch, never live"]
    direction LR
    LLM["LLM (Claude / Codex)<br/>drafts questions"]
    REVIEW["Teammate review<br/>checks every answer key"]
    SEED["Seed script<br/>loads approved questions"]
  end
  BROWSER <-->|"HTTPS"| NEXT
  NEXT <-->|"service key"| SUPA
  BROWSER -.->|"reads with the public key, limited by RLS"| SUPA
  LLM --> REVIEW
  REVIEW --> SEED
  SEED -->|"approved questions only"| SUPA
  classDef highlight fill:#E3EEFB,stroke:#1F6FD1,stroke-width:2px
  class NEXT highlight
```

*Figure 4. System architecture · 3 runtime parts, 3-step content pipeline*

| Route | What it does | Stories |
| --- | --- | --- |
| `GET /api/today` | Today's lesson (no answer keys) and where the learner left off | US-3, US-5 |
| `POST /api/answer` | Checks an answer, returns the result and explanation, records a mistake | US-4, US-6, US-9 |
| `POST /api/complete` | Awards XP and updates the personal and group streak | US-7, US-12 |
| `GET /api/review`, `POST /api/review/answer` | Lists open mistakes and clears them when answered correctly | US-9 |
| `POST /api/groups`, `POST /api/groups/join` | Creates a group or joins one with a code | US-11 |
| `GET /api/groups/[id]` | Group streak, today's status and members | US-12 |
| `POST /api/groups/[id]/nudge` | Sends one nudge per member per day | US-13 |
| `GET /api/groups/[id]/leaderboard` | This week's XP by member | US-14 |
