# Job search

**Live: [terry-resume.github.io/Job-Agent](https://terry-resume.github.io/Job-Agent/)**

The candidate side of the studio’s hiring loop. It scores openings, including the studio’s own roles from People, against a profile, shows the points behind every score, and follows each application by stage.

Built with React and Vite. All people, games and numbers are fictional.

## The problem

Inside the suite, this is the candidate's side of the studio's hiring loop. People posts a role and moves applications through stages; a candidate needs to see the same role among their other options, understand why it is or isn't a good fit, and follow their application.

## Who it's for

A job seeker, here a fictional senior PM named Alex Moreno, weighing the studio's roles against outside openings.

## Key product decisions

- **Every point is explained.** The fit score is the sum of its reasons, each shown with its points.
- **Signals can subtract.** A role that asks for more seniority than the profile loses points instead of just gaining fewer.
- **Only a full match scores 100.** Role, skills, pay against a target, location, level and domain each have a weight, and the weights sum to 100.
- **One loop, two sides.** Applying to the studio sends the application to Hiring in People, and stage changes there show up here.

## What I left out

- Real job boards and résumé parsing.
- Letting the candidate change the weights. They are written out in `src/data.js` for now.

## How I'd measure it

- Share of applications sent to openings scoring 70 or more.
- Applications that reach Interview, by score band.

## What it shares

- Roles opened in People are listed here
- Applying to the studio sends the application to Hiring in People
- Stage changes made there show up here

The candidate and every company are fictional.

## How the apps share data

This is one of twelve apps for Lantern Row Games, a fictional studio. They are all published under one address, so they share storage in the visitor’s browser. `studio/` answers `fetch('/api/…')` calls from that storage and tells every open tab when something changes. There is no server and no sign-in. Each visitor has their own copy of the data, and “Reset sample data” in the app menu restores the original.

Every repository carries the same `studio/` folder, so a change to it needs copying to the other eleven.

The twelve apps, with the repository each one lives in:

| App | Repository | What it does |
| --- | --- | --- |
| [Projects](https://terry-resume.github.io/PM-Tool/) | `PM-Tool` | Roadmap, Gantt, sprints, burndown and project health |
| [Calendar](https://terry-resume.github.io/Calendar-Scheduler/) | `Calendar-Scheduler` | Meetings, availability and time-zone-aware booking |
| [Documents](https://terry-resume.github.io/Document-Repo/) | `Document-Repo` | Design docs, policies and templates with a naming rule |
| [People](https://terry-resume.github.io/HR-Tool/) | `HR-Tool` | Roster, hiring, onboarding, agreements and compliance |
| [Assistant](https://terry-resume.github.io/Executive-Assistant/) | `Executive-Assistant` | Action items, and follow-ups pulled from meeting notes |
| **Job search** (this app) | `Job-Agent` | The candidate side of hiring: openings scored against a profile |
| [Video](https://terry-resume.github.io/Video-Editor/) | `Video-Editor` | Edit plans, clips and captions from a transcript |
| [Social](https://terry-resume.github.io/Social-Media-Dash/) | `Social-Media-Dash` | Content pipeline, schedule and reach |
| [Finance](https://terry-resume.github.io/burnrate-finance/) | `burnrate-finance` | Burn, runway, budget against actual, and what-if runway |
| [Analytics](https://terry-resume.github.io/prism-analytics/) | `prism-analytics` | Self-serve charts and reports |
| [AI quality](https://terry-resume.github.io/PRD/) | `PRD` | Tests and a ship gate for AI features |
| [Legal](https://terry-resume.github.io/Legal-Agent/) | `Legal-Agent` | A wording checklist for studio agreements |

Open any app and choose **How these apps connect** in the top bar for a three-step tour.

## Run it

```bash
npm install
npm run dev
npm test
npm run build
```

Run on its own, an app works with its own copy of the sample data. Pushing to `main` publishes the site through GitHub Actions.
