# Firestore Schema - dev-twin

Single source of truth for all Firestore collections and document shapes.
Claude Code must update this file whenever the schema changes.

---

## Collections

### users/{uid}

Stores basic user info and role. Created on first login.

| Field       | Type                     | Description              |
|-------------|--------------------------|--------------------------|
| role        | `"intern"` \| `"senior"` \| `"qa"` | Determines dashboard view |
| displayName | `string`                 | Display name in UI       |
| email       | `string`                 | Login email              |
| createdAt   | `timestamp`              | Account creation time    |

---

### developerProfiles/{uid}

Stores ingested knowledge context for every developer on the team. The uid matches the user's auth uid. Every team member gets a profile - interns, seniors, anyone. This enables bidirectional agent-to-agent communication (e.g. senior can ask intern's agent for status updates, intern can ask senior's agent for technical guidance).

| Field         | Type               | Description                          |
|---------------|--------------------|--------------------------------------|
| displayName   | `string`           | Developer's name                     |
| sources       | `string[]`         | Origin labels, e.g. `["ado-prs"]`   |
| contextChunks | `ContextChunk[]`   | Array of ingested text chunks        |
| lastUpdated   | `timestamp`        | Last time context was added/changed  |

#### ContextChunk shape

| Field     | Type     | Description                              |
|-----------|----------|------------------------------------------|
| text      | `string` | The actual content (PR comment, message) |
| source    | `string` | Where it came from, e.g. `"ado-pr-42"`  |
| timestamp | `string` | When the original content was created    |

---

### interactions/{auto-id}

Stores every agent-to-agent interaction. Both intern and senior dev dashboards read from this collection.

| Field         | Type                                              | Description                                   |
|---------------|---------------------------------------------------|-----------------------------------------------|
| fromUser      | `string`                                          | Asking user's uid (any role)                  |
| toProfile     | `string`                                          | Target developer's uid (any role)             |
| question      | `string`                                          | What the intern asked                         |
| response      | `string`                                          | Agent's generated answer                      |
| confidence    | `number`                                          | 0-1 score from LLM                            |
| escalated     | `boolean`                                         | `true` if confidence below threshold          |
| humanOverride        | `string \| null`                                  | Senior dev's corrected answer, if overridden  |
| parentInteractionId  | `string \| null`                                  | References original interaction doc ID for follow-ups, default null |
| status               | `"resolved"` \| `"escalated"` \| `"overridden"`  | Current state of the interaction              |
| createdAt     | `timestamp`                                       | When the question was asked                   |

---

## Indexes needed

- `interactions` - composite index on `toProfile` + `createdAt` (desc) for senior dev dashboard
- `interactions` - composite index on `fromUser` + `createdAt` (desc) for intern dashboard

---

## Security rules (test mode for challenge)

Currently running in test mode. Production rules would restrict:
- `users/{uid}` - read/write only by matching uid
- `developerProfiles/{uid}` - read by any authenticated user, write only by matching uid or admin
- `interactions` - read by `fromUser` or `toProfile`, create by authenticated interns
