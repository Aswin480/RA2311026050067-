import { BASE_URL, TOKEN, CREDENTIALS, setToken } from '../utils/constants.js';

async function refreshToken() {
  try {
    const authResponse = await fetch(`${BASE_URL}/evaluation-service/auth`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(CREDENTIALS)
    });
    if (authResponse.ok) {
      const data = await authResponse.json();
      setToken(data.access_token);
      return data.access_token;
    }
  } catch (err) {
    console.error("Token refresh failed", err);
  }
  return null;
}

export async function fetchNotifications(page = null, limit = null, type = null, isRetry = false) {
  let url = `${BASE_URL}/evaluation-service/notifications`;
  const params = new URLSearchParams();

  if (page) params.append('page', page);
  if (limit) params.append('limit', limit);
  if (type && type !== 'All') params.append('notification_type', type);

  if (params.toString()) {
    url += `?${params.toString()}`;
  }

  let response = await fetch(url, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${TOKEN}`,
      'Content-Type': 'application/json'
    }
  });

  if (!response.ok) {
    if ((response.status === 401 || response.status === 403) && !isRetry) {
      const newToken = await refreshToken();
      if (newToken) {
        return fetchNotifications(page, limit, type, true);
      }
    }
    throw new Error(`Failed to fetch: ${response.status}`);
  }

  let data = await response.json();
  if (data && data.notifications) {
    return data.notifications;
  }
  return data;
}
