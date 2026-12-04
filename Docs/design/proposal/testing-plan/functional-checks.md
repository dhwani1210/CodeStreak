# Functional Checks (Happy/Edge Paths)

| Case ID | Story | Steps | Expected |
| --- | --- | --- | --- |
| TC-1 | US-1 | Sign in as demo account A on a phone, then on a laptop | Same XP and streak on both |
| TC-2 | US-1 | Signed in as account B, request account A's attempts | No data returned (RLS) |
| TC-3 | US-2 | First sign-in, tap Skip – start at Level 1 | Learn opens at World 1, unit 1 |
| TC-4 | US-3 | Answer 2 questions, close the app, reopen the same day | Resumes at question 3 |
| TC-5 | US-3 | Turn off Wi-Fi and tap Check | "Your answer wasn't saved" with Retry; place kept |
| TC-6 | US-4 | Use only the keyboard to select line 5 and Check | Line selected and checked without a mouse |
| TC-7 | US-6 | Answer wrongly | "Not quite", correct line marked, explanation shown |
| TC-8 | US-7 | Finish 3/3 correct | +45 XP; streak goes up by 1 |
| TC-9 | US-7 | Finish today's lesson, then open it again | Answers read-only; no extra XP |
| TC-10 | US-7 | Finish on 2 days in a row, then skip a day | Streak goes 1 → 2, then restarts at 1 |
| TC-11 | US-9 | Clear 1 mistake in review on a day with no lesson | +5 XP; today counts for the streak |
| TC-12 | US-11 | Enter a wrong invite code | Error message; code stays in the field; no group joined |
| TC-13 | US-12 | Group of 4; 3 members finish | "Safe for today"; group streak +1 |
| TC-14 | US-12 | Group of 4; 2 members finish | Next group day: group streak 0; personal streaks unchanged |
| TC-15 | US-12 | Group of 2; 1 member finishes | Group streak resets to 0 |
| TC-16 | US-12 | Member joins mid-day | Not counted until the next group day |
| TC-17 | US-12 | Two members finish in different time zones near midnight | Group day follows the creator's time zone |
| TC-18 | US-13 | Nudge the same member twice in one day | Second tap not possible; button shows "Nudged" |

Streak and group-day logic (TC-10, TC-13 to TC-17) also get automated unit tests, because those rules are the easiest to get wrong.
