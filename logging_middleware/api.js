import fs from 'fs';
import path from 'path';

// Parse .env manually
try {
  const envFile = fs.readFileSync(path.resolve(process.cwd(), '.env'), 'utf8');
  envFile.split('\n').forEach(line => {
    const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
    if (match) {
      const key = match[1];
      let value = match[2] || '';
      value = value.trim().replace(/^['"](.*)['"]$/, '$1');
      if (!process.env[key]) {
        process.env[key] = value;
      }
    }
  });
} catch (err) {
  // Ignore error if .env is missing or we are in a browser context
}

const config = {
  baseUrl: process.env.BASE_URL || 'http://20.207.122.201',
  email: process.env.EMAIL,
  name: process.env.NAME,
  rollNo: process.env.ROLL_NO,
  accessCode: process.env.ACCESS_CODE,
  clientID: process.env.CLIENT_ID,
  clientSecret: process.env.CLIENT_SECRET
};

let cachedToken = null;
let tokenExpiryTime = null;
let authPromise = null;

export async function authenticate() {
  if (cachedToken && tokenExpiryTime && Date.now() < tokenExpiryTime) {
    return cachedToken;
  }
  
  if (authPromise) {
    return authPromise;
  }

  authPromise = (async () => {
    try {
      const response = await fetch(`${config.baseUrl}/evaluation-service/auth`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: config.email,
          name: config.name,
          rollNo: config.rollNo,
          accessCode: config.accessCode,
          clientID: config.clientID,
          clientSecret: config.clientSecret
        })
      });

      if (!response.ok) {
        throw new Error(`Auth failed with status ${response.status}`);
      }

      const data = await response.json();
      cachedToken = data.access_token;
      // Assuming expires_in is in seconds
      tokenExpiryTime = Date.now() + (data.expires_in * 1000) - 5000;
      
      return cachedToken;
    } catch (err) {
      cachedToken = null;
      tokenExpiryTime = null;
      throw err;
    } finally {
      authPromise = null;
    }
  })();

  return authPromise;
}

export async function sendLog(logData) {
  try {
    let token = await authenticate();

    let response = await fetch(`${config.baseUrl}/evaluation-service/logs`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(logData)
    });

    if (response.status === 401) {
      // Token might have expired, clear cache and retry once
      cachedToken = null;
      tokenExpiryTime = null;
      token = await authenticate();

      response = await fetch(`${config.baseUrl}/evaluation-service/logs`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(logData)
      });
    }

    if (!response.ok) {
      throw new Error(`Log endpoint failed with status ${response.status}`);
    }
  } catch (err) {
    // Silent catch - do not throw
  }
}
