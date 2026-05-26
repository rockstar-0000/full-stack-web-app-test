import { useEffect, useState } from "react";

const API_BASE = "/api";

export default function App() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${API_BASE}/health`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(setHealth)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <main
      style={{
        fontFamily: "sans-serif",
        maxWidth: 640,
        margin: "2rem auto",
        padding: "0 1rem",
      }}
    >
      <h1>Interview App</h1>

      <section>
        <h2>API Health</h2>
        {error && <p style={{ color: "red" }}>Error: {error}</p>}
        {health ? (
          <pre
            style={{ background: "#f4f4f4", padding: "1rem", borderRadius: 4 }}
          >
            {JSON.stringify(health, null, 2)}
          </pre>
        ) : (
          !error && <p>Loading…</p>
        )}
      </section>
    </main>
  );
}
