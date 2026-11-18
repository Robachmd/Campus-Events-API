
import 'server-only';

const API_URL = process.env.API_URL;
const API_KEY = process.env.API_KEY;

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    cache: 'no-store',
    ...options,
    headers: {
      ...options.headers,
      'x-api-key': API_KEY,
    },
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
}

export async function getEvents({ sortBy = 'eventDate', order = 'asc' } = {}) {
  const params = new URLSearchParams({ sortBy, order });

  const data = await request(`/api/events?${params.toString()}`);

  return Array.isArray(data) ? data : data.items ?? [];
}

export async function getEventById(id) {
  return request(`/api/events/${id}`);
}

export async function getEventSessions(eventId) {
  return request(`/api/events/${eventId}/sessions`);
}

export async function getSession(id, sessionId) {
  return request(`/api/events/${id}/sessions/${sessionId}`);
}
