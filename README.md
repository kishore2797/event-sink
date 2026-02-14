# 📜 Event Sink

> **Event-sourced state** — Append events, project to current state. Full history, replay, time-travel. Built for 2035-style event-driven architecture.

[![Event Sourcing](https://img.shields.io/badge/Architecture-Event%20Sourced-0B3D91?style=flat-square)](https://github.com)
[![Design](https://img.shields.io/badge/Design-Immutable%20Log-61DAFB?style=flat-square)](https://github.com)

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Architecture](#-architecture)
- [Quick Start](#-quick-start)
- [API Reference](#-api-reference)
- [Extending](#-extending)

---

## 🌟 Overview

This project implements an **event-sourced store**:

| Feature | Description |
|---------|-------------|
| **Append Events** | Immutable log: `{ type, payload }` |
| **Projection** | Reduce events → current state |
| **Replay** | Rebuild state from any point |
| **History** | Full event stream, queryable |

### Key Features

- **Append-only** — Events never modified or deleted
- **Projectors** — Per-aggregate or global state builders
- **Replay** — Rebuild state from event log
- **Extensible** — Add new event types and projectors

---

## 🏗 Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     EVENT SINK API                                │
│  • POST /append — Add event                                       │
│  • GET /state — Current projected state                          │
│  • GET /events — Event log                                        │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                     EVENT STORE                                  │
│  • Append-only log [ { id, type, payload, timestamp } ]         │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                     PROJECTOR                                    │
│  • Reduce events → state                                         │
│  • (state, event) => newState                                   │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+

### Install & Run

```bash
cd 07-event-sink
npm run install:all
npm run backend   # :4013
npm run frontend  # :4014
```

Open **http://localhost:4014**

---

## 📡 API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/events/append` | Append event (body: `{ type, payload }`) |
| `GET` | `/api/events` | Get event log |
| `GET` | `/api/events/state` | Projected state |
| `POST` | `/api/events/replay` | Replay from scratch |

---

## ⚙️ Extending

See `ARCHITECTURE.md` for:
- Multiple aggregates
- Snapshots
- Persistence

---

## 📜 License

MIT
