# Notification System Design

## Stage 1

### Problem Statement
The goal here was to pull a raw list of notifications from the API and figure out how to rank them so the user actually sees the most important stuff first. To do this, I built a scoring system that balances how inherently important a notification type is with how recently it was posted, and then slices out the top 10 results.

### Scoring Formula
Every notification gets a score using this basic formula:
`Priority Score = Type Weight + Recency Score`

- **Type Weight**: This is the base importance of the category.
  - `Placement` = 3 (Most important)
  - `Result` = 2
  - `Event` = 1 (Least important)
- **Recency Score**: I calculated this using `1 / (1 + minutesSince(Timestamp))`. This normalizes the time gap into a tiny decimal between 0 and 1. A brand new notification gets a score close to 1, and as it gets older, the score slowly decays toward 0.

By adding these together, we get a foolproof ranking. An old 'Placement' notification (minimum score of 3) will always outrank a brand new 'Event' notification (maximum score of 2). However, if there are two 'Event' notifications, the newer one will have a higher decimal score and rank higher.

### Dealing with Ties
If two notifications have the exact same type and happened at the exact same minute, the JavaScript `sort` method kicks in. Since it's a stable sort, it just preserves the original order they came in from the API response.

### Strategy for Keeping Top 10 Fresh
Since new notifications are always coming in, here's how I'd keep the list updated in a real production environment:
1. **WebSockets or Polling**: We'd need to ingest new data either by opening a WebSocket connection to the backend or just polling the API every 30-60 seconds.
2. **Re-calculating**: The moment a new notification hits, the recency score for everything currently in the list has to be recalculated because the "current time" has changed.
3. **Data Structures**: For a massive list, we'd want to maintain a max-heap or priority queue so we aren't constantly re-sorting thousands of items. But for standard loads, just recalculating the decimals and doing a quick array re-sort is plenty fast.

### Example Ranked Output

| Rank | Type      | Message                                 | Score    |
|------|-----------|-----------------------------------------|----------|
| 1    | Placement | Interview scheduled for tomorrow        | 3.9800   |
| 2    | Placement | Application accepted                    | 3.1200   |
| 3    | Result    | Math exam grades published              | 2.8500   |
| 4    | Result    | Physics assignment graded               | 2.0500   |
| 5    | Event     | Guest lecture starts in 5 mins          | 1.9500   |
| 6    | Event     | Campus festival announcement            | 1.0200   |
