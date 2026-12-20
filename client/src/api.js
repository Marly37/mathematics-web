async function readErrorMessage(res) {
  try {
    const data = await res.json();
    return data?.error || `HTTP ${res.status}`;
  } catch {
    return `HTTP ${res.status}`;
  }
}

export async function apiRequest(url, options = {}) {
  const headers = {
    ...(options.body ? { "Content-Type": "application/json" } : {}),
    ...(options.headers || {}),
  };
  const res = await fetch(url, { ...options, headers });
  if (!res.ok) {
    throw new Error(await readErrorMessage(res));
  }
  return res.json();
}

export const api = {
  getTopics: () => apiRequest("/api/topics"),
  getPresets: (topicId) =>
    apiRequest(topicId ? `/api/presets?topicId=${topicId}` : "/api/presets"),
  createPreset: (payload) =>
    apiRequest("/api/presets", { method: "POST", body: JSON.stringify(payload) }),
  updatePreset: (id, payload) =>
    apiRequest(`/api/presets/${id}`, { method: "PATCH", body: JSON.stringify(payload) }),
  deletePreset: (id) =>
    apiRequest(`/api/presets/${id}`, { method: "DELETE" }),
  getProblems: (presetId) =>
    apiRequest(presetId ? `/api/problems?presetId=${presetId}` : "/api/problems"),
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
