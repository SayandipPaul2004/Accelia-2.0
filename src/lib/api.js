// src/lib/api.js
const BASE = (process.env.NEXT_PUBLIC_API_BASE_URL || "")
  .trim()
  .replace(/\/$/, "");

// Shared request helper: handles errors and the { success, data, message } shape
async function request(path, options = {}) {
  if (!BASE) {
    throw new Error("NEXT_PUBLIC_API_BASE_URL is not set");
  }

  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers },
  });

  const json = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(json.message || `Request failed (${res.status})`);
  }
  if (json.success === false) {
    throw new Error(json.message || "Request failed");
  }

  return json.data ?? json;
}

// ---------- GET ----------

export function fetchExpertise() {
  return request("/api/expertise", { cache: "no-store" });
}

export function fetchSolutions() {
  return request("/api/solutions", { cache: "no-store" });
}

export function fetchLocations() {
  return request("/api/locations", { cache: "no-store" });
}

// ---------- POST: use in client components (forms) ----------

export function postJSON(path, body) {
  return request(path, {
    method: "POST",
    body: JSON.stringify(body),
  });
}
