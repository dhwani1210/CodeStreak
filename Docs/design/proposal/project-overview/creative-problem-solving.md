# Creative Problem Solving (Clarify – Ideate – Converge)

We chose a mobile-first micro-learning app with group streaks because it fits learners' short time gaps and teaches by doing, not by watching or reading.

## Clarify

### Facts

- Code review is a core industry skill for developers.
- AI-generated code often looks correct but can contain bugs, security issues and hallucinated APIs.

### Assumptions (to test)

- Learners know Python loops, functions and basic data structures.
- Learners use AI assistants to write code and don't check the output thoroughly.
- Learners want quick learning on the go, mostly on a phone.
- A shared streak in a group of up to 5 motivates rather than stresses.
- Short daily practice builds real review skill, not just familiarity with our question format.
- Questions can be answered by tapping lines or choosing options, without running code.

## Ideate

| # | Idea | Source |
| --- | --- | --- |
| 1 | Mobile micro-learning app with AI code review challenges, basic to advanced | Proposal, Lab 3 Idea A |
| 2 | Gamification: XP, streaks, study groups | Lab 3 Idea B |
| 3 | "Spot the bug" puzzles | Lab 3 Idea C |
| 4 | Offline content for spotty connections | Lab 3 Idea D |
| 5 | Pairing with a senior developer to learn review | Proposal |
| 6 | YouTube video series | Proposal |
| 7 | Blogs and company review guidelines | Proposal |
| 8 | Certification course or workshops on secure code review | Proposal |

## Converge

We combined ideas 1, 2 and 3 into one concept. Idea 4 became a reliability requirement (resume and retry on a bad connection) rather than full offline mode.

| Criterion | Why the chosen concept wins |
| --- | --- |
| Desirability | Self-paced and 5 minutes long, unlike courses, exams or workshops. Hands-on, unlike videos or blogs. The group streak adds the outside motivation Bob says he needs. |
| Feasibility | Tap-a-line and multiple-choice answers need no code execution, so Next.js and Supabase can deliver it within the course timeline. |
| Viability | It complements senior mentoring (idea 5) instead of replacing it: learners arrive at real reviews better prepared. |

Rejected for the MVP: senior pairing (doesn't scale and depends on others' time), video and blogs (passive), certification and workshops (too long for the persona's schedule).

How the concept evolved after Lab 4: Lab 3 proposed that the group streak grows when 75% of members finish, and the Proposal required everyone. The final design settles between them: one member may miss in groups of 3 or more, so one busy day doesn't break the whole group's streak. We also added a "Review mistakes" session so learners revisit wrong answers, and a nudge so groupmates can remind each other before the streak breaks.
