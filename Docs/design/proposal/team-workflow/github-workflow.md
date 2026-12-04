# GitHub Workflow

- **Repository:** [github.com/dhwani1210/CodeStreak](https://github.com/dhwani1210/CodeStreak) · **Default branch:** main (protected; changes merge only through pull requests).
- **Branching:** `feature/<issue#>-short-name` or `fix/<issue#>-short-name`; small PRs (under 200 lines); request review from a teammate; branches deleted after merging.
- **Issues & milestones:** every PR links an issue. Labels: feature, bug, docs, epic-1 to epic-4. Milestones: Design proposal, Build 1, Build 2, Final. Releases: v0.1 (setup), v0.2 (design proposal), v1.0 (Build 1), v1.1 (Build 2), v2.0 (final).
- **WIP limits:** at most 1 card In progress per person and 3 In review.

## PR checklist and Definition of Done

- [ ] Linked issue's acceptance criteria pass
- [ ] Lint passes; tests added where logic changed (streaks, XP)
- [ ] Screenshots attached for UI changes
- [ ] Reviewed and approved by one teammate within 72 hours
- [ ] Works on a 375 px phone screen and with a keyboard
- [ ] Any new Supabase table has a Row Level Security policy
- [ ] AI-assisted code is noted in the PR description
