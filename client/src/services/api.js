const BASE_URL = import.meta.env.VITE_API_URL || "/api";

class ApiError extends Error {
  constructor(message, status, errors = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

async function request(path, options = {}) {
  const url = `${BASE_URL}${path}`;
  const config = {
    ...options,
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers
    }
  };

  let res;
  try {
    res = await fetch(url, config);
  } catch (err) {
    if (err.name === "AbortError") {
      throw err;
    }
    throw new ApiError("Network error: Unable to reach the BugTracker server.", 0);
  }

  if (res.status === 204) {
    return null;
  }

  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }

  if (!res.ok) {
    const message = data?.message || `Request failed with status ${res.status}`;
    throw new ApiError(message, res.status, data?.errors || {});
  }

  return data;
}

export const bugsApi = {
  list(filters = {}, signal) {
    const params = new URLSearchParams();
    if (filters.status) params.set("status", filters.status);
    if (filters.severity) params.set("severity", filters.severity);
    if (filters.q) params.set("q", filters.q);
    const qs = params.toString();
    return request(`/bugs${qs ? `?${qs}` : ""}`, { signal });
  },

  get(id, signal) {
    return request(`/bugs/${id}`, { signal });
  },

  create(payload) {
    return request("/bugs", {
      method: "POST",
      body: JSON.stringify(payload)
    });
  },

  update(id, payload) {
    return request(`/bugs/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload)
    });
  },

  patch(id, payload) {
    return request(`/bugs/${id}`, {
      method: "PATCH",
      body: JSON.stringify(payload)
    });
  },

  remove(id) {
    return request(`/bugs/${id}`, {
      method: "DELETE"
    });
  }
};
