// Locally the API runs on :3000. Online, the website forwards /api to the backend
// (frontend/vercel.json), so the browser only talks to one domain.
export const API_URL = import.meta.env.VITE_API_URL ?? (import.meta.env.PROD ? '/api' : 'http://localhost:3000');

// GET without a body, POST with one. The server's message becomes the error.
export async function api(path, body) {
  const res = await fetch(`${API_URL}${path}`, body === undefined ? undefined : {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const error = await res.json().catch(() => null);
    throw new Error(error?.message ?? `Request failed (${res.status})`);
  }
  return res.json();
}
