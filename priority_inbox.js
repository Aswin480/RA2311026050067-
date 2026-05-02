import { Log } from './logging_middleware/logger.js';
import { authenticate } from './logging_middleware/api.js';

const TYPE_WEIGHTS = {
  'Placement': 3,
  'Result': 2,
  'Event': 1
};

function calculateMinutesSince(timestampStr) {
  const past = new Date(timestampStr).getTime();
  const now = Date.now();
  return Math.max(0, (now - past) / (1000 * 60));
}

async function fetchNotifications() {
  await Log("frontend", "info", "utils", "Starting priority inbox fetch");
  
  try {
    const token = await authenticate();
    const baseUrl = process.env.BASE_URL || 'http://20.207.122.201';

    const response = await fetch(`${baseUrl}/evaluation-service/notifications`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP Error ${response.status}`);
    }

    let data = await response.json();
    if (data && data.notifications) {
      data = data.notifications;
    }
    await Log("frontend", "info", "api", `Fetched ${data.length || 0} notifications`);
    return data;
  } catch (err) {
    await Log("frontend", "error", "api", "Failed to fetch: " + err.message);
    throw err;
  }
}

async function main() {
  try {
    const notifications = await fetchNotifications();

    const scoredNotifications = notifications.map(notif => {
      const typeWeight = TYPE_WEIGHTS[notif.Type] || 0;
      const minutesSince = calculateMinutesSince(notif.Timestamp);
      const recencyScore = 1 / (1 + minutesSince);
      const finalScore = typeWeight + recencyScore;
      
      return {
        ...notif,
        score: finalScore
      };
    });

    // Sort descending by score
    scoredNotifications.sort((a, b) => b.score - a.score);

    // Get top 10
    const top10 = scoredNotifications.slice(0, 10);

    console.log("=== Top 10 Priority Notifications ===");
    for (let i = 0; i < top10.length; i++) {
      const item = top10[i];
      const message = item.Message;
      const scoreStr = item.score.toFixed(4);
      console.log(`${i + 1}. [${item.Type}] ${message} (Score: ${scoreStr})`);
      await Log("frontend", "debug", "utils", `Ranked #${i + 1}: ${message} score=${scoreStr}`);
    }
    
    // Allow logs to flush since they are fire-and-forget
    setTimeout(() => {
      process.exit(0);
    }, 1000);
  } catch (err) {
    console.error("Error executing priority inbox:", err.message);
    setTimeout(() => {
      process.exit(1);
    }, 1000);
  }
}

main();
