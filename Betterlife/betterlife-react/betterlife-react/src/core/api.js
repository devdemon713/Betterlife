const BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api').replace(/\/+$/, '');

function getHeaders() {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export const api = {
  async get(path, params = {}) {
    const url = new URL(`${BASE_URL}${path}`);
    Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, String(v)));
    const res = await fetch(url.toString(), { headers: getHeaders() });
    if (!res.ok) { const err = await res.json().catch(() => ({})); throw { status: res.status, error: err }; }
    return res.json();
  },
  async getBlob(path) {
    const res = await fetch(`${BASE_URL}${path}`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Download failed');
    return res.blob();
  },
  async post(path, body) {
    const res = await fetch(`${BASE_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...getHeaders() },
      body: JSON.stringify(body),
    });
    if (!res.ok) { const err = await res.json().catch(() => ({})); throw { status: res.status, error: err }; }
    return res.json();
  },
  async postFormData(path, formData) {
    const res = await fetch(`${BASE_URL}${path}`, {
      method: 'POST', headers: getHeaders(), body: formData,
    });
    if (!res.ok) { const err = await res.json().catch(() => ({})); throw { status: res.status, error: err }; }
    return res.json();
  },
  async put(path, body = {}) {
    const res = await fetch(`${BASE_URL}${path}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...getHeaders() },
      body: JSON.stringify(body),
    });
    if (!res.ok) { const err = await res.json().catch(() => ({})); throw { status: res.status, error: err }; }
    return res.json();
  },
};
