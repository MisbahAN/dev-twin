# dev-twin

AI digital twins for engineering teams. Every developer gets an agent trained on their work context (PRs, chat messages, code reviews). Teammates ask the agent instead of interrupting the person, and anything the agent is unsure about gets escalated back to the real human.

Built in 2 hours for a 100% AI code generation challenge.

## How it works

1. **Ask** a teammate's twin a question from your dashboard.
2. The twin answers in that person's voice using their stored context, plus a confidence score.
3. **Low confidence** (below 0.7) flags the answer for human review.
4. The real developer gets notified and can **approve, edit, or override** the answer.
5. Everyone sees a shared log of who asked what and how it was resolved.

It works both ways: an intern can ask a senior's twin for guidance, and a senior can ask an intern's twin for a status update.

## Architecture

```mermaid
flowchart LR
    U[Developer<br/>browser] -->|sign in| AUTH[Firebase Auth]
    U -->|ask question| API["/api/agent<br/>Next.js route"]

    API -->|1. load target's<br/>context chunks| FS[(Firestore)]
    API -->|2. system prompt<br/>+ question| LLM[Claude API]
    LLM -->|3. answer +<br/>confidence| API
    API -->|4. save interaction| FS

    FS -->|live updates| DASH[Dashboard<br/>log + escalations]
    DASH -->|approve / edit /<br/>override| FS
    DASH --> U
```

### Data model

| Collection | Holds |
| --- | --- |
| `users` | role (intern, senior, qa), name, email |
| `developerProfiles` | context chunks the twin answers from |
| `interactions` | question, answer, confidence, status (resolved, escalated, overridden) |

Full schema lives in [`docs/schema.md`](docs/schema.md).

## Design

- **Server side LLM calls.** The Anthropic key never reaches the browser. All calls go through a Next.js route handler.
- **Confidence as structured output.** The model returns `{ answer, confidence }` JSON so escalation is a simple threshold check.
- **Human in the loop.** The twin never has the final word on uncertain answers. The real developer does.
- **Follow up threads.** Each follow up carries the previous Q&A so conversations stay in context.
- **UI.** Warm orange theme with glass style cards, role badges, typing indicator, and suggestion chips for common questions.

## Tech stack

Next.js (App Router), TypeScript, Tailwind CSS, Firebase Auth, Firestore, Anthropic Claude API.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in Firebase config + DEV_TWIN_ANTHROPIC_KEY
npm run dev
```

### Seed demo data

1. Create Firebase Auth users for the demo accounts.
2. Put their UIDs into `data/seed.ts` (replace the `REPLACE_WITH_*` values).
3. Download a Firebase service account key to `serviceAccountKey.json` (gitignored).
4. Run `npx ts-node data/seed.ts`.

All seed data is fictional.

## Project layout

```
src/
  app/          pages and API routes
  features/     agent, auth, dashboard, escalation, ingestion
  components/   shared UI
  lib/          firebase, anthropic, constants
  types/        shared types
data/           fictional seed data and scripts
```
