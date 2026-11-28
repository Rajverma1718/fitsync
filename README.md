# FitSync

## Run locally on Windows

1. Install Node.js and MongoDB Atlas access.
2. Copy `server/.env.example` to `server/.env`. Set `MONGO_URI` to your Atlas connection string and replace `JWT_SECRET` with a long random value. Keep the real `.env` private.
3. In a PowerShell window:

   ```powershell
   cd .\server
   npm ci
   npm start
   ```

4. In a second PowerShell window:

   ```powershell
   cd .\client
   npm ci
   npm run dev -- --host 0.0.0.0 --port 5174
   ```

5. Open `http://localhost:5174`.

Smart Entry is available after login from the navigation at `/daily-entry`. It accepts natural-language daily activity, lets you review and edit parsed items, and saves them to the existing user-scoped trackers. See `SMART_DAILY_ENTRY.md` for its usage guide.

The project requires a valid MongoDB connection to register, log in, and save entries. AI features also require the relevant API key configured on the server.

## Private configuration and data

Real `.env` files, installed dependencies, and exported user datasets are excluded from this repository. Only `server/.env.example` is provided; it contains setup placeholders, not credentials. Never put database credentials, API keys, or JWT signing secrets into React code or commit them to Git.

The raw, feature, and training datasets are private generated files. To regenerate them from a database you own, run these commands from `server/` after configuring your local `.env`:

```powershell
node ml/data/exportRawData.js
node ml/data/createFeatures.js
node ml/data/defineTarget.js
```

The existing model and its metadata are retained. The metadata describes a four-record training run used to check the pipeline; its training accuracy is not evidence of general prediction quality. Do not use these predictions for medical decisions.
