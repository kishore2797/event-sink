/**
 * Event Sink — Append-only event log + projection
 *
 * Events are immutable. State is derived by reducing over the log.
 */

let idSeq = 1;
const events = [];

const INITIAL_STATE = { items: [], count: 0 };

function project(state, event) {
  const { type, payload } = event;
  switch (type) {
    case 'ITEM_ADDED':
      return {
        items: [...state.items, { id: payload.id, ...payload }],
        count: state.count + 1,
      };
    case 'ITEM_REMOVED':
      return {
        items: state.items.filter((i) => i.id !== payload.id),
        count: Math.max(0, state.count - 1),
      };
    case 'ITEM_UPDATED':
      return {
        items: state.items.map((i) => (i.id === payload.id ? { ...i, ...payload } : i)),
        count: state.count,
      };
    case 'RESET':
      return { ...INITIAL_STATE };
    default:
      return state;
  }
}

export function append(type, payload = {}) {
  const event = {
    id: `evt_${Date.now()}_${idSeq++}`,
    type,
    payload,
    timestamp: new Date().toISOString(),
  };
  events.push(event);
  return event;
}

export function getEvents() {
  return [...events];
}

export function getState() {
  return events.reduce(project, { ...INITIAL_STATE });
}

export function replay() {
  return getState();
}
