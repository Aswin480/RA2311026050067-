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
    // Ignore
  }
  return null;
}

/**
 * Sends a log entry to the evaluation service. Async-safe and fails silently.
 */
export async function Log(stack, level, pkg, message, isRetry = false) {
  const logData = {
    stack: stack.toLowerCase(),
    level: level.toLowerCase(),
    package: pkg.toLowerCase(),
    message: String(message)
  };

  fetch(`${BASE_URL}/evaluation-service/logs`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${TOKEN}`
    },
    body: JSON.stringify(logData)
  }).then(async (response) => {
    if ((response.status === 401 || response.status === 403) && !isRetry) {
      const newToken = await refreshToken();
      if (newToken) {
        return Log(stack, level, pkg, message, true);
      }
    }
  }).catch(() => {});
}
