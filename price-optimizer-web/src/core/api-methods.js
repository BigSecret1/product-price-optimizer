import { BASE_URL } from "./endpoints";

function getHeaders() {
  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };
  const token = localStorage.getItem("access");
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

class ApiMethods {
  static async apiRequest(method, endpoint, body = undefined) {
    const url = BASE_URL + endpoint;

    const options = {
      method,
      headers: getHeaders(),
    };

    // Only attach body for methods that support it
    if (method !== "GET" && method !== "HEAD" && body !== undefined) {
      options.body = JSON.stringify(body);
    }

    const res = await fetch(url, options);

    // Try to parse JSON; if it fails, keep null
    let data = null;
    try {
      data = await res.json();
    } catch (_) {}

    if (!res.ok) {
      // Throw parsed error (DRF often returns {detail: "..."} or field errors)
      throw data || { detail: `Request failed with status ${res.status}` };
    }
    return data;
  }

  static get(endpoint, query = {}) {
    const qs = new URLSearchParams(
      Object.fromEntries(
        Object.entries(query).filter(
          ([, v]) => v !== undefined && v !== null && v !== ""
        )
      )
    ).toString();

    const urlWithQs = qs ? `${endpoint}?${qs}` : endpoint;
    return this.apiRequest("GET", urlWithQs);
  }

  static post(endpoint, data) {
    return this.apiRequest("POST", endpoint, data);
  }

  static put(endpoint, data) {
    return this.apiRequest("PUT", endpoint, data);
  }

  static patch(endpoint, data) {
    return this.apiRequest("PATCH", endpoint, data);
  }

  static delete(endpoint) {
    return this.apiRequest("DELETE", endpoint);
  }
}

export default ApiMethods;
