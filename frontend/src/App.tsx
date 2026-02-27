import { useState, useEffect } from 'react';
import { api } from './services/api';
import type { HealthStatus } from './types';
import './App.css';

function App() {
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    api
      .get<HealthStatus>('/health')
      .then(setHealth)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  const statusColor = (s: string) =>
    s === 'ok' ? '#22c55e' : s === 'error' ? '#ef4444' : '#f59e0b';

  return (
    <div className="container">
      <h1>Mon Application</h1>
      <p className="subtitle">Express · React · PostgreSQL · Redis</p>

      {loading && <p className="info">Vérification des services...</p>}

      {error && <p className="error">Impossible de contacter le backend</p>}

      {health && (
        <div className="card">
          <h2 style={{ color: statusColor(health.status) }}>
            ● {health.status.toUpperCase()}
          </h2>
          <div className="services">
            {Object.entries(health.services).map(([name, status]) => (
              <div key={name} className="service">
                <span>{name}</span>
                <span style={{ color: statusColor(status) }}>{status}</span>
              </div>
            ))}
          </div>
          <p className="timestamp">
            {new Date(health.timestamp).toLocaleString('fr-FR')}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
