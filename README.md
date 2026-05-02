# Campus Notifications Hub

This repo contains my submission for the frontend campus hiring evaluation. It's split into a few main parts: a custom logging middleware, a script to rank priority notifications, and a full React frontend built with Vite.

## What's Inside

1. **/logging_middleware**: A standalone fetch-based logger that automatically handles token refreshes when the API throws a 401. It doesn't use any external packages.
2. **priority_inbox.js**: The Stage 1 script. It hits the evaluation endpoint, grabs the notifications, and runs them through a custom scoring algorithm (combining the notification weight with how recently it was posted) to spit out the top 10.
3. **/notification_app_fe**: The main Stage 2 React application.

## Frontend App Features
- **Vite + React**: Fast setup, with a custom proxy config in `vite.config.js` to get around CORS issues from the API.
- **Material UI**: Used exclusively for the design. It's fully responsive, meaning it scales down perfectly to a mobile view (try resizing the window or using dev tools).
- **Auto-Refresh Auth**: I implemented an interceptor-like pattern. If the token expires, it silently hits the `/auth` endpoint, grabs a new one, and retries the failed request so the user never notices.
- **Priority Inbox**: Located on a separate page, it filters out anything you've already read and sorts the remaining unread ones by importance. You can toggle between showing the top 5, 10, 15, or 20 items and filter by type.
- **Read/Unread State**: Clicking a notification marks it as read and saves it in your browser's `localStorage` so it persists between reloads.

## How to Run

1. Clone this repo and open the folder.
2. To test the Stage 1 algorithm, just run:
   `node priority_inbox.js`
3. To run the web app, navigate into the frontend folder:
   `cd notification_app_fe`
4. Install the packages:
   `npm install`
5. Start the dev server:
   `npm run dev`
6. Open your browser to `http://localhost:3000`.

*Note: Make sure your `.env` files are configured with your specific credentials if you want the auto-refresh to work properly!*
