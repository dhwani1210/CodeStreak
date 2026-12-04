# Risks & Mitigations

Our two biggest risks are keeping steady progress while working asynchronously over winter break, and wrong answer keys in AI-generated questions.

| Risk | Impact | Likelihood | Mitigation |
| --- | --- | --- | --- |
| Async work drifts without sprint deadlines | High | High | Weekly stand-ups, bi-weekly demo, cards stuck more than 3 days flagged and split or reassigned |
| Winter break slows Build 1 | Medium | High | Plan 6 working weeks, not 8; build Must stories first and move Should/Could to Build 2 |
| AI-generated answer key is wrong | High | Medium | Generate before launch; a teammate reviews every question; reviewed_by is required to publish |
| Team is new to Next.js and Supabase | High | Medium | Build one thin end-to-end slice (sign-in + one lesson) by December 18; pair on the first PRs |
| The design now has more features than 6 weeks allow | Medium | Medium | MoSCoW in [2.1](requirements/user-stories.md): only Must stories are committed for Build 1; leaderboard and freeze are Could |
| Streak bugs at midnight or across time zones | Medium | Medium | Server-side dates only; streak logic in one module with unit tests (TC-10, TC-13 to TC-17) |
| Group streak or nudges feel stressful | Medium | Medium | One-person allowance, once-a-day nudge limit; test with interview questions 4–5 in the usability check |
| Misconfigured RLS leaks another user's data | High | Low | RLS policy in the Definition of Done; two-account test on every new table (TC-2) |
| Free-tier limits on Supabase or Vercel | Low | Low | Small app, demo data only; monitor usage |
