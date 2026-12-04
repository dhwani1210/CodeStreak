# Problem Space & Proto-Persona

## Problem Statement (How Might We)

How might we help CS students who know Python basics build a daily habit of reviewing AI-generated code and recognising errors, despite having only short gaps of time on their phones and little motivation to practise alone?

This HMW carries over from our Project Proposal, refined with the time and motivation constraints from Lab 3. A student who knows Python basics may struggle to judge unfamiliar AI-generated code because they lack repeated review practice and clear feedback. As a result, incorrect code can slip into assignments and internship work. These causes and impacts are assumptions based on our own experience, not research findings.

## Proto-Persona: Bob

Bob is fictional. His profile and quote are assumptions, not interview evidence.

| Name / age | Bob, 22 |
| --- | --- |
| Context | Third-year CS student with a part-time internship; uses ChatGPT or Claude for most assignments |
| Quote | "The AI's code usually runs, so I submit it. I just can't tell when it's quietly wrong." |
| Goals | Understand unfamiliar code quickly, including AI code · Catch bugs before a grader or teammate does · Feel confident in internship code reviews instead of only approving · Build job-ready skills for interviews |
| Frustrations | AI code looks clean, so subtle bugs and security issues slip past · Courses teach writing code, rarely reviewing it · Long courses don't fit around classes, work and commuting |
| Environment | Time-poor · Studies on his phone during a 20–30 minute commute · Laptop at home · Motivated more by classmates than solo goals |

## Mini-Personas

The mini-personas test where Bob might be wrong. All four personas appear as members of the same study group in our Figma journey (bob_commute, priya_codes, marcus_dev, jordan_j).

| Mini-persona | Contrast with Bob | What it tests | Design impact if confirmed |
| --- | --- | --- | --- |
| Priya, 29, bootcamp grad, job hunting | Studies in long evening blocks on a laptop | Is 5-minute mobile practice the right format? | Desktop layout must be equally good; Review mistakes gives her more to do after the daily lesson. |
| Marcus, 24, junior developer | Not a student; cares about security and performance | Is AI code review a felt need? | Later units use pull-request-style snippets; juniors become a second segment. |
| Jordan, 19, first-year CS student | Doesn't know the basics yet | Is "knows the basics" the right entry point? | A "Read it" world before "Spot the bug", and a skippable placement quiz that starts beginners at Level 1. |

Validation status: Bob and the mini-personas are assumption-based. To sanity-check them, we discussed the 5-question interview script from our Project Proposal within our team: four Digital Technologies students who work full-time and use AI coding tools. Our answers broadly matched Bob's situation (heavy AI use, little review practice, studying in short gaps), but this is a small and biased sample because we designed the product. We treat every persona detail as a hypothesis, and the usability check in [Section 9](../testing-plan/usability-checks.md) is our first test with people outside the team.
