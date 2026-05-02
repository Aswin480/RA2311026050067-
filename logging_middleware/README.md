# Logging Middleware

This is a simple, dependency-free logger built for the campus hiring evaluation. I designed it to send logs directly to the external service without interrupting the rest of the application.

### Key Details
- **No external packages**: It strictly uses Node's built-in `fetch`.
- **Auto Token Refresh**: It caches the auth token in memory. If the API throws a 401 Unauthorized, it wipes the cache, fetches a fresh token using your credentials, and retries the log automatically.
- **Fire and forget**: It runs asynchronously, so it won't slow down or block whatever component or controller is calling it.
- **Silent failures**: If the network drops or the API is down, it just catches the error and moves on rather than crashing your app.

### Setting it up

You'll need a `.env` file where your app runs. Drop these variables in:

```env
VITE_BASE_URL=http://...
VITE_CLIENT_ID=your_client_id
VITE_CLIENT_SECRET=your_secret
VITE_EMAIL=your_email
VITE_ROLL_NO=your_roll
VITE_ACCESS_CODE=your_code
VITE_NAME=your_name
```
*(Note: I used the `VITE_` prefix since I'm using Vite in the frontend app, but you can adapt it as needed).*

### How to use it

Just import the `Log` function and pass it the 4 required arguments: `stack`, `level`, `package`, and `message`.

```javascript
import { Log } from './logging_middleware/logger.js';

// In a React component
Log("frontend", "info", "component", "User clicked the submit button");

// In a Node backend
Log("backend", "error", "db", "Failed to connect to database");
```

### Accepted Values

**Stack:** `backend`, `frontend`  
**Level:** `debug`, `info`, `warn`, `error`, `fatal`  
**Package (Frontend):** `api`, `component`, `hook`, `page`, `state`, `style`, `auth`, `config`, `middleware`, `utils`  
**Package (Backend):** `cache`, `controller`, `cron_job`, `db`, `domain`, `handler`, `repository`, `route`, `service`, `auth`, `config`, `middleware`, `utils`
