import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { LearnHubApi } from '@/lib/learnhub-api';

// jsdom provides localStorage; isolate every case with fresh storage.
beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

function lastCall(fetchMock: ReturnType<typeof vi.fn>) {
  return fetchMock.mock.calls.at(-1)!;
}

describe('LearnHubApi request building', () => {
  it('builds the URL, method, JSON headers, and body for authenticated GETs', async () => {
    localStorage.setItem('lh_token', 'token-123');
    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ user: { id: 'student' } }), { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);

    const api = new LearnHubApi('https://api.learnhub.dev/', () => localStorage.getItem('lh_token'));
    const data = await api.me();

    expect(data).toEqual({ user: { id: 'student' } });
    const [url, init] = lastCall(fetchMock) as [string, RequestInit];
    expect(url).toBe('https://api.learnhub.dev/api/auth/me');
    expect(init.method).toBe('GET');
    expect((init.headers as Record<string, string>)['Authorization']).toBe('Bearer token-123');
    expect((init.headers as Record<string, string>)['Content-Type']).toBe('application/json');
    expect(init.body).toBeUndefined();
  });

  it('omits Authorization when no token is stored', async () => {
    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ items: [] }), { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);

    const api = new LearnHubApi('https://api.learnhub.dev', () => null);
    await api.listCourses({ page: 2, page_size: 9 });

    const [url, init] = lastCall(fetchMock) as [string, RequestInit];
    expect(url).toBe('https://api.learnhub.dev/api/courses?page=2&page_size=9');
    expect((init.headers as Record<string, string>)['Authorization']).toBeUndefined();
  });

  it('sends JSON bodies with the right method and encoded path params', async () => {
    localStorage.setItem('lh_token', 'tok');
    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ ok: true }), { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);

    const api = new LearnHubApi('https://api.learnhub.dev', () => localStorage.getItem('lh_token'));
    await api.toggleFavorite('re/act');

    const [url, init] = lastCall(fetchMock) as [string, RequestInit];
    expect(url).toBe('https://api.learnhub.dev/api/favorites/re%2Fact');
    expect(init.method).toBe('POST');
    expect(init.body).toBeUndefined();
  });

  it('normalizes server error payloads into Error messages', async () => {
    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ error: 'Incorrect password.' }), { status: 401 }));
    vi.stubGlobal('fetch', fetchMock);

    const api = new LearnHubApi('https://api.learnhub.dev', () => null);
    await expect(api.login('x@y.dev', 'nope')).rejects.toThrow('Incorrect password.');
  });

  it('falls back to a status-bound message when the error body is unusable', async () => {
    const fetchMock = vi.fn(async () => new Response('<html>boom</html>', { status: 500 }));
    vi.stubGlobal('fetch', fetchMock);

    const api = new LearnHubApi('https://api.learnhub.dev', () => null);
    await expect(api.deleteAccount()).rejects.toThrow('LearnHub API request failed (500).');
  });
});
