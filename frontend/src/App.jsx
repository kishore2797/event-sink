import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [state, setState] = useState(null);
  const [events, setEvents] = useState([]);
  const [addName, setAddName] = useState('');
  const [addValue, setAddValue] = useState('');
  const [loading, setLoading] = useState(false);

  const refresh = async () => {
    const [sRes, eRes] = await Promise.all([
      fetch('/api/events/state'),
      fetch('/api/events/events'),
    ]);
    setState(await sRes.json());
    setEvents(await eRes.json());
  };

  useEffect(() => {
    refresh();
  }, []);

  const append = async (type, payload) => {
    setLoading(true);
    try {
      await fetch('/api/events/append', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, payload }),
      });
      await refresh();
    } finally {
      setLoading(false);
    }
  };

  const addItem = () => {
    if (!addName.trim()) return;
    const id = `item_${Date.now()}`;
    append('ITEM_ADDED', { id, name: addName.trim(), value: addValue ? Number(addValue) : 0 });
    setAddName('');
    setAddValue('');
  };

  const removeItem = (id) => append('ITEM_REMOVED', { id });
  const reset = () => append('RESET', {});

  return (
    <div className="app">
      <header className="header">
        <div className="logo">
          <span className="icon">📜</span>
          <div>
            <h1>Event Sink</h1>
            <p>Append-only log · Projected state · Event sourcing</p>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="section">
          <h3>Current State</h3>
          {state && (
            <div className="state-card">
              <p><strong>Items:</strong> {state.count}</p>
              <ul>
                {state.items?.map((i) => (
                  <li key={i.id}>
                    <span>{i.name}</span>
                    <span className="value">{i.value}</span>
                    <button className="remove" onClick={() => removeItem(i.id)}>×</button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="section">
          <h3>Append Event</h3>
          <div className="add-form">
            <input
              placeholder="Name"
              value={addName}
              onChange={(e) => setAddName(e.target.value)}
            />
            <input
              type="number"
              placeholder="Value"
              value={addValue}
              onChange={(e) => setAddValue(e.target.value)}
            />
            <button onClick={addItem} disabled={loading}>Add Item</button>
          </div>
          <button className="secondary" onClick={reset} disabled={loading}>Reset</button>
        </div>

        <div className="section">
          <h3>Event Log ({events.length})</h3>
          <div className="event-list">
            {events.slice().reverse().map((e) => (
              <div key={e.id} className="event">
                <span className="type">{e.type}</span>
                <span className="payload">{JSON.stringify(e.payload)}</span>
                <span className="time">{new Date(e.timestamp).toLocaleTimeString()}</span>
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className="footer">
        <span>Event Sink · Event Sourcing · 2035</span>
      </footer>
    </div>
  );
}

export default App;
