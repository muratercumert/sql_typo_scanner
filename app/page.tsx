'use client';

import { useState } from 'react';

export default function Home() {
  const [sqlCode, setSqlCode] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleScan = async () => {
    if (!sqlCode.trim()) return;

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/scan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ sql: sqlCode }),
      });

      const data = await response.json();
      if (data.error) {
        setResult(`Error: ${data.error}`);
      } else {
        setResult(data.result);
      }
    } catch (error) {
      setResult('An error occurred while scanning the code.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container">
      <header style={{ marginBottom: '3rem' }}>
        <h1>SQL Typo Scanner</h1>
        <p className="subtitle">
          Intelligent SQL analysis powered by Gemini 2.0 Flash
        </p>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <section className="glass-panel" style={{ padding: '2rem' }}>
          <textarea
            className="input-area"
            placeholder="Paste your SQL query here..."
            value={sqlCode}
            onChange={(e) => setSqlCode(e.target.value)}
            spellCheck={false}
          />
          <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'center' }}>
            <button
              className="btn-primary"
              onClick={handleScan}
              disabled={loading || !sqlCode.trim()}
            >
              {loading ? (
                <span className="loading-dots">
                  Scanning<span>.</span><span>.</span><span>.</span>
                </span>
              ) : (
                'Scan for Issues'
              )}
            </button>
          </div>
        </section>

        {result && (
          <section className="glass-panel result-card" style={{ padding: '2rem', borderColor: 'rgba(99, 102, 241, 0.3)' }}>
            <h2 style={{
              marginBottom: '1.5rem',
              fontSize: '1.25rem',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <span style={{ color: '#10b981' }}>●</span> Analysis Result
            </h2>
            <div className="result-content">
              {result}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
