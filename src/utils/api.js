const BASE_URL = 'http://localhost:8000';

// Bypass ngrok's browser-warning interstitial page for API calls
const BASE_HEADERS = {
  'Content-Type': 'application/json',
  'ngrok-skip-browser-warning': 'true',
};

async function request(path, options = {}) {
  const { headers: extraHeaders, ...rest } = options;
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { ...BASE_HEADERS, ...extraHeaders },
    ...rest,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const detail = data.detail;
    throw new Error(
      typeof detail === 'string'
        ? detail
        : Array.isArray(detail)
        ? detail.map((e) => e.msg).join(', ')
        : `Request failed with status ${res.status}`
    );
  }

  return data;
}

const auth = (token) => ({ Authorization: `Bearer ${token}` });

export const authAPI = {
  login: (email, password) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  register: (email, password) =>
    request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  me: (token) =>
    request('/auth/me', { headers: auth(token) }),

  changePassword: (token, currentPassword, newPassword) =>
    request('/auth/change-password', {
      method: 'POST',
      headers: auth(token),
      body: JSON.stringify({ current_password: currentPassword, new_password: newPassword }),
    }),

  removeProfilePhoto: async (token) => {

    const response = await fetch(
      "http://127.0.0.1:8000/auth/remove-profile-photo",
      {
        method: "DELETE",

        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.json();

  },
};

export const testsAPI = {
  list: (token, page = 1, pageSize = 50, status = null) => {
    const params = new URLSearchParams({ page, page_size: pageSize });
    if (status) params.set('status', status);
    return request(`/tests?${params}`, { headers: auth(token) });
  },

  reports: (token, page = 1, pageSize = 20, status = null) => {
    const params = new URLSearchParams({ page, page_size: pageSize });
    if (status) params.set('status', status);
    return request(`/tests/reports?${params}`, { headers: auth(token) });
  },

  create: (token, url, testTypes = ['performance'], options = {}) =>
    request('/tests', {
      method: 'POST',
      headers: auth(token),
      body: JSON.stringify({ url, config: { test_types: testTypes, options } }),
    }),

  get: (token, id) =>
    request(`/tests/${id}`, { headers: auth(token) }),

  update: (token, id, payload) =>
    request(`/tests/${id}`, {
      method: 'PATCH',
      headers: auth(token),
      body: JSON.stringify(payload),
    }),

  delete: (token, id) =>
    request(`/tests/${id}`, { method: 'DELETE', headers: auth(token) }),

  /** Queue a test run — returns 202 immediately */
  run: (token, id) =>
    request(`/tests/${id}/run`, { method: 'POST', headers: auth(token) }),

  /** Fetch full agent results for a completed test */
  results: (token, id) =>
    request(`/tests/${id}/results`, { headers: auth(token) }),
};

export const subscriptionAPI = {
  me: (token) =>
    request('/subscriptions/me', { headers: auth(token) }),

  update: (token, payload) =>
    request('/subscriptions/me', {
      method: 'PUT',
      headers: auth(token),
      body: JSON.stringify(payload),
    }),
};
