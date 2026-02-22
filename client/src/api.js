import { API_BASE } from './api/axios.js';

async function request(url, options = {}) {
  const res = await fetch(url, { credentials: 'include', ...options });
  const text = await res.text();
  let data;
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    throw new Error(res.ok ? 'Invalid response' : `Server error (${res.status}). Is the backend running on port 5000?`);
  }
  return data;
}

export async function register(data) {
  return request(`${API_BASE}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
}

export async function login(uname, password) {
  return request(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ uname, password }),
  });
}

export async function getBalance() {
  return request(`${API_BASE}/balance`);
}
