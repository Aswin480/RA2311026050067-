import { TYPE_WEIGHTS } from './constants.js';

export function computePriorityScore(notification) {
  const typeWeight = TYPE_WEIGHTS[notification.Type] || 0;
  const minutesSince = calculateMinutesSince(notification.Timestamp);
  const recencyScore = 1 / (1 + minutesSince);
  return typeWeight + recencyScore;
}

export function calculateMinutesSince(timestampStr) {
  const past = new Date(timestampStr).getTime();
  const now = Date.now();
  return Math.max(0, (now - past) / (1000 * 60));
}

export function formatTimestamp(timestampStr) {
  const date = new Date(timestampStr);
  const now = new Date();
  const seconds = Math.round((now - date) / 1000);
  const minutes = Math.round(seconds / 60);
  const hours = Math.round(minutes / 60);
  const days = Math.round(hours / 24);

  if (seconds < 60) return 'Just now';
  if (minutes < 60) return `${minutes} min ago`;
  if (hours < 24) return `${hours} hr ago`;
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  
  return date.toLocaleDateString();
}
