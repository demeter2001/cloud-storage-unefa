const BASE_URL = "http://localhost:4000/api";

async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.message || "Request failed");
    error.status = response.status;
    throw error;
  }
  return data;
}

export const api = {
  register(payload) {
    return request("/auth/register", { method: "POST", body: JSON.stringify(payload) });
  },
  login(payload) {
    return request("/auth/login", { method: "POST", body: JSON.stringify(payload) });
  },
  me() {
    return request("/auth/me");
  },
  getFiles() {
    return request("/files");
  },
  createFile(payload) {
    return request("/files", { method: "POST", body: JSON.stringify(payload) });
  },
  getEvents() {
    return request("/events");
  },
  createEvent(payload) {
    return request("/events", { method: "POST", body: JSON.stringify(payload) });
  },
  updateEvent(id, payload) {
    return request(`/events/${id}`, { method: "PUT", body: JSON.stringify(payload) });
  },
  deleteEvent(id) {
    return request(`/events/${id}`, { method: "DELETE" });
  },
  sendSupportTicket(payload) {
    return request("/support/tickets", { method: "POST", body: JSON.stringify(payload) });
  },
};
