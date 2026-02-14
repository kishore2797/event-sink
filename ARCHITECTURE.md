# Event Sink — Architecture

## Design Philosophy

This system implements **event sourcing** inspired by:
- **Event Store** — Append-only, projections
- **CQRS** — Command/query separation
- **Kafka** — Immutable log

We use an **in-memory** event log with a single projector. Extensible to persistence, snapshots.

---

## 1. Event Schema

```json
{
  "id": "evt_123",
  "type": "ITEM_ADDED",
  "payload": { "id": "x", "name": "foo" },
  "timestamp": "2025-02-14T12:00:00.000Z"
}
```

---

## 2. Projection

Reducer: `(state, event) => newState`

| Event Type | Effect |
|------------|--------|
| `ITEM_ADDED` | Add item to list |
| `ITEM_REMOVED` | Remove by id |
| `ITEM_UPDATED` | Update by id |
| `RESET` | Clear state |

---

## 3. Replay

To rebuild state: `events.reduce(projector, initialState)`

---

## 4. Extensibility

- **Snapshots** — Store state at event N, replay from N+1
- **Multiple projectors** — Different views of same log
- **Persistence** — Append to file, SQLite, or event store
