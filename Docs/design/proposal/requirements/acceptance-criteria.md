# Acceptance Criteria (Given/When/Then)

Business rules shared by several stories are defined once here; the criteria for each story below refer to them.

- **XP:** +15 XP per correct answer in a daily lesson (45 XP for 3/3); +5 XP per mistake cleared in a review session. A finished lesson can be reviewed but never earns XP twice.
- **Personal streak:** a day counts when the learner finishes the daily lesson or a review session, by the learner's local calendar day. The streak goes up by 1 if the previous day counted and restarts at 1 after a missed day, unless a streak freeze covers it (US-10).
- **Group streak:** groups have up to 5 members. A group day counts when every eligible member finishes a lesson or review, except that one member may miss in groups of 3 or more. The group day follows the creator's time zone. A member who joins today becomes eligible tomorrow. If a group day doesn't count, the group streak resets to 0; personal streaks are not affected.
- **Dates:** all streak dates are calculated on the server from server time, never from the phone's clock.

## Criteria by Story

### US-1 Demo sign-in

- **Given** I'm on the sign-in screen, **When** I pick a demo test account, **Then** I land on the Learn page with that account's saved progress.
- **Given** I signed in on my phone, **When** I sign in on a laptop with the same account, **Then** I see the same XP and streak.

### US-2 Placement

- **Given** it's my first sign-in, **When** I finish signing in, **Then** I see "Find your starting level" with Take the quiz and Skip – start at Level 1.
- **Given** I finish the 8-question quiz, **When** I reach the Learn page, **Then** my starting unit matches my result.

### US-3 Daily lesson

- **Given** I haven't done today's lesson, **When** I open the app, **Then** I see "Today's challenge" with "3 questions, about 5 minutes" and a Start button.
- **Given** I close the app after question 2, **When** I reopen it the same day, **Then** I resume at question 3.
- **Given** I lose my connection, **When** I tap Check, **Then** I see "Your answer wasn't saved" with Retry, and I keep my place.

### US-4 Tap a line

- **Given** a spot-the-bug question, **When** I tap a line, **Then** it is marked "Selected" and Check becomes enabled.
- **Given** I'm using a keyboard, **When** I Tab into the code, **Then** Up/Down arrows move between lines and Enter selects one.

### US-5 AI prompt shown

- **Given** any question, **When** it loads, **Then** the instruction says what the AI was asked to do (for example "The AI wrote this to average a list") above the code.

### US-6 Explanation

- **Given** I answer correctly, **When** I tap Check, **Then** I see a check icon, "Correct – nice catch!" and a 1–2 sentence explanation.
- **Given** I answer wrongly, **When** I tap Check, **Then** I see an X icon, "Not quite", the correct line marked, and an explanation of the fix.

### US-7 XP and personal streak

- **Given** I answer all 3 questions, **When** the summary loads, **Then** I see my score, XP earned and streak, following the rules in [2.2](acceptance-criteria.md).
- **Given** I already finished today, **When** I open the lesson again, **Then** I can review my answers but earn no extra XP or streak.

### US-9 Review mistakes

- **Given** I got a question wrong, **When** I open Learn, **Then** "Review mistakes" shows the count, for example "Review 1 mistake".
- **Given** I answer a review question correctly, **When** I tap Finish, **Then** the mistake is cleared, I earn +5 XP, and today counts for my streak.

### US-11 Create or join a group

- **Given** I'm not in a group, **When** I enter a group name and tap Create group, **Then** I see the group page with an invite code I can copy.
- **Given** I enter an invalid invite code, **When** I tap Join group, **Then** I see "That code doesn't match a group" and can try again.
- **Given** I'm not a member of a group, **When** I open its page by URL, **Then** I see an option to join and none of the group's data.

### US-12 Group streak

- **Given** I open the group page, **When** it loads, **Then** I see the group streak, each member marked "Done today" or "Not yet", and how many more are needed today.
- **Given** a group of 4 where 3 members finish, **When** the third finishes, **Then** the page shows "Safe for today" and the group streak goes up by 1.
- **Given** a group of 4 where only 2 finish, **When** the next group day starts, **Then** the group streak resets to 0 and personal streaks are unchanged.

### US-13 Nudge

- **Given** a groupmate shows "Not yet", **When** I tap Nudge, **Then** the button changes to "Nudged" and I can't nudge them again that day.
- **Given** I was nudged, **When** I next open Learn, **Then** I see "[name] nudged you in [group]" above today's challenge.
