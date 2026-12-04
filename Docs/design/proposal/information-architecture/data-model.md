# Content / Data Model

Each learner gets their own daily lesson from their current unit, so the placement result decides which questions they see.

| Entity | Key fields | Notes |
| --- | --- | --- |
| User | id, display_name, time_zone, xp, streak, last_counted_date, freezes, current_unit_id | Demo test accounts only. Each user reads only their own row. |
| World | id, title, order | Groups units by skill, for example "Read it" then "Spot the bug". |
| Unit | id, world_id, title, order | For example "Loops and range"; later units unlock in order. |
| Question | id, unit_id, type (predict output / spot the bug / review AI code), ai_prompt, code, options, answer_key, explanation, reviewed_by | The answer key stays on the server. A question can't be published until a teammate fills reviewed_by. |
| Lesson | id, user_id, date, unit_id, question_ids (3), status | One daily lesson per learner per day. |
| Attempt | id, user_id, question_id, lesson_id, answer, is_correct, created_at | One per question per lesson, so XP can't be earned twice. |
| Mistake | user_id, question_id, created_at, cleared_at | Feeds Review mistakes; cleared when answered correctly. |
| Group | id, name, invite_code, creator_id, time_zone, streak | Up to 5 members; the creator's time zone sets the group day. |
| Group Member | group_id, user_id, joined_at | Eligible for the streak from the next group day. |
| Group Day | group_id, date, eligible_members, completed_members, counted | Records who finished each day so the group streak is fair. |
| Nudge | group_id, from_user, to_user, date | At most one per sender, member and day. |

The weekly leaderboard is calculated from Attempts (XP earned Monday to Sunday), so it needs no table of its own. Every table has a Supabase Row Level Security policy: learners read only their own data, and group members see only each other's display names, daily completion and weekly XP.
