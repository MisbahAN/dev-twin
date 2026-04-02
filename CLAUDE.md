# dev-twin

AI-powered developer digital twins for engineering teams. Each developer gets a personal AI agent trained on their work context (PRs, Slack messages, code reviews), enabling agent-to-agent knowledge transfer with human-in-the-loop escalation.

## Project context

This is a proof-of-concept built for a 2-hour 100% AI code generation challenge. The app demos two users - an intern and a senior developer - where the intern's agent queries the senior dev's agent, and both see the interaction on their dashboards.

## Tech stack

- Next.js 14 (App Router)
- TypeScript (strict mode)
- Tailwind CSS
- Firebase Authentication (email/password)
- Firebase Firestore
- Anthropic Claude API (for agent responses)

## Folder structure

```
src/
  app/                    # Next.js App Router pages
    (auth)/               # login, signup routes
    dashboard/            # role-based dashboard
    api/                  # API routes
  components/
    ui/                   # reusable UI primitives (button, card, input, badge)
    layout/               # header, sidebar, page wrappers
  features/
    auth/                 # auth logic, guards, role routing
    ingestion/            # pull and store developer context
    agent/                # query senior dev agent, build prompt, call Anthropic API
    dashboard/            # interaction log, activity feed
    escalation/           # confidence flagging, human override
  lib/
    firebase.ts           # firebase app init, auth, firestore exports
    anthropic.ts          # anthropic client wrapper
    constants.ts          # app-wide constants
  types/
    index.ts              # shared TypeScript types and interfaces
  hooks/                  # custom React hooks
```

## Firestore schema

### users/{uid}
```
{
  role: "intern" | "senior",
  displayName: string,
  email: string,
  createdAt: timestamp
}
```

### developerProfiles/{uid}
```
{
  displayName: string,
  sources: string[],            // e.g. ["ado-prs", "slack-messages"]
  contextChunks: {
    text: string,
    source: string,
    timestamp: string
  }[],
  lastUpdated: timestamp
}
```

### interactions/{id}
```
{
  fromUser: string,             // intern uid
  toProfile: string,            // senior dev uid
  question: string,
  response: string,
  confidence: number,           // 0-1, prompted from LLM
  escalated: boolean,
  humanOverride: string | null,
  status: "resolved" | "escalated" | "overridden",
  createdAt: timestamp
}
```

## Features (5 total)

1. **Developer profile ingestion** - seed or import developer context (PR descriptions, review comments, Slack messages) into Firestore under their profile. Every team member gets a profile regardless of role.
2. **Two-account auth system** - Firebase auth with role-based dashboards. Both users can ask questions to any other developer's agent and see their own interaction history.
3. **Ask the agent (bidirectional)** - any user types a question targeting another developer's agent. It hits the Anthropic API with the target dev's context chunks as system prompt, returns an answer in that developer's style with a confidence score. Works both ways - intern asks senior's agent for technical guidance, senior asks intern's agent for progress updates.
4. **Interaction dashboard** - both users see a shared log of all agent interactions with question, response, confidence, timestamp, and escalation status. Filterable by direction (asked by me / asked to my agent).
5. **Human escalation** - when confidence is below threshold, the interaction is flagged for human review. The target developer sees a notification and can approve, edit, or override the response.

## Code conventions

### File rules
- Maximum 80 lines per file, split if longer
- One component per file
- One hook per file
- Feature logic stays in its feature folder

### Naming
- camelCase for functions, variables, hooks
- PascalCase for components and types/interfaces
- kebab-case for file names and folder names
- Prefix hooks with `use` (e.g. `useInteractions`)
- Prefix types with capital letter, no `I` prefix (e.g. `User`, not `IUser`)

### TypeScript
- Strict mode, no `any` types
- Define all types in `src/types/index.ts` or co-locate in feature folder if feature-specific
- Use explicit return types on functions

### Styling
- Tailwind CSS only, no inline styles, no CSS modules
- No custom CSS files unless absolutely necessary

### Components
- Functional components only
- No business logic in components - extract to hooks or utility functions
- Props interfaces defined above the component in the same file

### Imports
- Absolute imports using `@/` alias (maps to `src/`)
- Group imports: react/next first, then external libs, then internal modules

### Comments
- Only add comments when the logic is non-obvious or involves a workaround
- No comments that restate what the code already says (e.g. `// set name` above `setName()`)
- Use `// TODO:` for intentional shortcuts that need revisiting
- Use `// HACK:` for workarounds with a brief explanation of why
- Function/component-level JSDoc only when the purpose is not clear from the name and params
- Never comment out code - delete it

## Anti-patterns to avoid

- No god files (files doing multiple unrelated things)
- No business logic in components
- No direct Firestore calls in components - use hooks or service functions in lib/
- No hardcoded strings - use constants
- No nested ternaries
- No `console.log` left in code (use a logger utility if needed)
- No `any` type anywhere

## Git rules

- Do not make commits on my behalf
- Do not push to any branch
- Do not create pull requests
- I handle all git operations myself

## Documentation rules

- Never create documentation files, README updates, or markdown docs unless I explicitly ask
- Do not generate changelogs, ADRs, or spec documents
- Focus only on implementing code changes
- If the Firestore schema changes (new fields, new collections, renamed fields), update `docs/schema.md` to reflect the change immediately - this is the one exception to the no-docs rule
- Keep `docs/schema.md` as the single source of truth for database structure

## API patterns

### Anthropic API calls
- All calls go through `src/lib/anthropic.ts`
- Use `src/app/api/` route handlers to keep API keys server-side
- System prompt should include the senior dev's context chunks and instruction to respond as that developer would
- Response must include a confidence score (0-1) as structured output

### Firebase calls
- All Firestore operations go through service functions in `src/lib/firebase.ts` or feature-specific service files
- Use typed wrappers around Firestore reads/writes
- Handle loading and error states in every hook that touches Firestore
