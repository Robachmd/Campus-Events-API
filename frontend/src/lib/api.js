
import "server-only";

const API_URL = process.env.API_URL;
const API_KEY = process.env.API_KEY;

async function request(endpoint, options = {}) {
  if (!API_URL || !API_KEY) {
    throw new Error("API_URL or API_KEY is missing from .env.local");
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    cache: "no-store",
    headers: {
      ...options.headers,
      "x-api-key": API_KEY,
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || `Request failed: ${response.status}`);
  }

  return result.data ?? result;
}

export async function getEvents(params = {}) {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== "" && value !== undefined && value !== null) {
      query.set(key, String(value));
    }
  });

  const queryString = query.toString();

  return request(`/events${queryString ? `?${queryString}` : ""}`);
}

export async function getUpcomingEvents() {
  return request("/events/upcoming");
}

export async function getEventById(id) {
  return request(`/events/${id}`);
}

export async function getEventSessions(id) {
  return request(`/events/${id}/sessions`);
}

export async function getSession(id, sessionId) {
  return request(`/events/${id}/sessions/${sessionId}`);
}
