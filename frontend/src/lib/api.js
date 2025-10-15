const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000';

export function getAuthToken() {
  return localStorage.getItem('token') || '';
}

export function setAuthToken(token) {
  localStorage.setItem('token', token);
}

async function api(path, { method = 'GET', body, auth = false } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (auth) {
    const token = getAuthToken();
    if (token) headers['Authorization'] = `Bearer ${token}`;
  }
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `HTTP ${res.status}`);
  }
  return res.status === 204 ? null : res.json();
}

export const AuthAPI = {
  login: (password) => api('/auth/login', { method: 'POST', body: { password } }),
};

export const BlogsAPI = {
  list: () => api('/blogs/'),
  get: (id) => api(`/blogs/${id}`),
  create: (data) => api('/blogs/', { method: 'POST', body: data, auth: true }),
  update: (id, data) => api(`/blogs/${id}`, { method: 'PUT', body: data, auth: true }),
  remove: (id) => api(`/blogs/${id}`, { method: 'DELETE', auth: true }),
  comments: {
    list: (id) => api(`/blogs/${id}/comments`),
    create: (id, data) => api(`/blogs/${id}/comments`, { method: 'POST', body: data }),
  }
};

export const WishlistAPI = {
  list: () => api('/wishlist/'),
  create: (data) => api('/wishlist/', { method: 'POST', body: data, auth: true }),
  update: (id, data) => api(`/wishlist/${id}`, { method: 'PUT', body: data, auth: true }),
  remove: (id) => api(`/wishlist/${id}`, { method: 'DELETE', auth: true }),
};

export const CommentsAPI = {
  listAll: () => api('/comments'),
};
