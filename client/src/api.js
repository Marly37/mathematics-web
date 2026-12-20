const API_BASE = (import.meta.env.VITE_API_URL || "").trim().replace(/\/+$/, "");

function buildUrl(path) {
  return API_BASE ? `${API_BASE}${path}` : path;
}

async function readErrorMessage(res) {
  try {
    const data = await res.json();
    return data?.error || `HTTP ${res.status}`;
  } catch {
    return `HTTP ${res.status}`;
  }
}

export async function apiRequest(path, options = {}) {
  const headers = {
    ...(options.body ? { "Content-Type": "application/json" } : {}),
    ...(options.headers || {}),
  };
  const res = await fetch(buildUrl(path), { ...options, headers });
  if (!res.ok) {
    throw new Error(await readErrorMessage(res));
  }
  const contentType = res.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    throw new Error(
      "API returned HTML instead of JSON. On Vercel, either deploy from the repo root (with /api) or set VITE_API_URL to your backend URL."
    );
  }
  return res.json();
}

export const api = {
  getTopics: () => apiRequest("/api/topics"),
  getPresets: (topicId) =>
    apiRequest(topicId ? `/api/presets?topicId=${encodeURIComponent(topicId)}` : "/api/presets"),
  createPreset: (payload) =>
    apiRequest("/api/presets", { method: "POST", body: JSON.stringify(payload) }),
  updatePreset: (id, payload) =>
    apiRequest(`/api/presets/${id}`, { method: "PATCH", body: JSON.stringify(payload) }),
  deletePreset: (id) =>
    apiRequest(`/api/presets/${id}`, { method: "DELETE" }),
  getProblems: (presetId) =>
    apiRequest(presetId ? `/api/problems?presetId=${encodeURIComponent(presetId)}` : "/api/problems"),
  checkProblem: (id, answer) =>
    apiRequest(`/api/problems/${id}/check`, {
      method: "POST",
      body: JSON.stringify({ answer }),
    }),
  toggleProblem: (id) =>
    apiRequest(`/api/problems/${id}/toggle`, { method: "PATCH" }),
  getWorkspaces: () => apiRequest("/api/workspaces"),
  createWorkspace: (payload) =>
    apiRequest("/api/workspaces", { method: "POST", body: JSON.stringify(payload) }),
  updateWorkspace: (id, payload) =>
    apiRequest(`/api/workspaces/${id}`, { method: "PATCH", body: JSON.stringify(payload) }),
  deleteWorkspace: (id) =>
    apiRequest(`/api/workspaces/${id}`, { method: "DELETE" }),
};
