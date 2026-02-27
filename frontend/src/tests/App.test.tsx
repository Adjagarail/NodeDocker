import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import App from '../App';

const mockHealth = {
  status: 'ok',
  timestamp: new Date().toISOString(),
  services: { database: 'ok', redis: 'ok' },
};

beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockHealth),
    }),
  );
});

describe('App', () => {
  it('affiche le titre', () => {
    render(<App />);
    expect(screen.getByText('Mon Application')).toBeInTheDocument();
  });

  it('affiche le statut OK après chargement', async () => {
    render(<App />);
    await waitFor(() => {
      expect(screen.getByText('● OK')).toBeInTheDocument();
    });
  });

  it('affiche les services', async () => {
    render(<App />);
    await waitFor(() => {
      expect(screen.getByText('database')).toBeInTheDocument();
      expect(screen.getByText('redis')).toBeInTheDocument();
    });
  });
});
