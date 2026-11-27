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
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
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

// ---------- GET: use in server components ----------

export function fetchExpertise() {
  return request("/api/expertise", { cache: "no-store" });
  // Or cache for 5 minutes: { next: { revalidate: 300 } }
}

// Add more the same way, with your real routes, for example:
// export const fetchInsights = () => request("/api/insights", { cache: "no-store" });
// export const fetchCareers  = () => request("/api/careers",  { cache: "no-store" });

// ---------- POST: use in client components (forms) ----------

export function postJSON(path, body) {
  return request(path, {
    method: "POST",
    body: JSON.stringify(body),
  });
}
