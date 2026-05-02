export const BASE_URL = import.meta.env.VITE_BASE_URL || '';
export let TOKEN = import.meta.env.VITE_AUTH_TOKEN || 'placeholder_token';

export const CREDENTIALS = {
  email: import.meta.env.VITE_EMAIL,
  name: import.meta.env.VITE_NAME,
  rollNo: import.meta.env.VITE_ROLL_NO,
  accessCode: import.meta.env.VITE_ACCESS_CODE,
  clientID: import.meta.env.VITE_CLIENT_ID,
  clientSecret: import.meta.env.VITE_CLIENT_SECRET
};

export function setToken(newToken) {
  TOKEN = newToken;
}

export const TYPE_WEIGHTS = {
  'Placement': 3,
  'Result': 2,
  'Event': 1
};
