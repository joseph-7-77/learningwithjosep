# Learning With Joseph

The website is served by a Node.js/Express backend. Student accounts and learning
progress are stored in a local SQLite database instead of browser storage.

## Run locally

1. Install Node.js 22.13 or newer.
2. Open PowerShell in the `backend` folder.
3. Copy `.env.example` to `.env` and replace the example admin password with a
   private password of at least 16 characters.

   ```powershell
   Copy-Item .env.example .env
   ```

4. Install dependencies and start the server:

   ```powershell
   npm install
   npm start
   ```

   The start command builds Tailwind CSS locally before launching the server.
   To rebuild the stylesheet manually, run `npm run build:css`.

5. Open http://localhost:3000.

The admin portal uses the `ADMIN_USERNAME` and `ADMIN_PASSWORD` values in
`backend/.env`. Admin sign-in stays disabled until those values are configured.
Keep `.env` private; it is excluded from version control.
An admin password was previously placed in the example file. Treat it as
exposed: replace it anywhere it may have been reused before using the admin
account.

## Backend features

- Student registration and sign-in with scrypt password hashes and HTTP-only
  session cookies
- Student progress persistence with server-calculated quiz scores and
  idempotent point awards
- Server-issued, student-bound, one-use quiz attempts for starter, topic, and
  spelling quizzes; attempts expire after 15 minutes and answer keys remain in
  the private backend module
- One-time reading-comprehension awards after at least 2 of 3 answers are
  correct, first review bonus, and a once-daily validated math-photo submission
  award, with uploads limited to five attempts per student every 15 minutes
- Administrator-only post publishing and deletion, with server-side visibility
  filtering
- Administrator PDF uploads up to 5 MB, stored outside the public static folder
  and served only to students allowed to view the associated post
- Persisted reviews and administrator activity logs
- Pseudonymous leaderboard
- SQLite database at `backend/data/app.sqlite`

Run the backend tests with `npm test` from the `backend` folder.

## Back up and restore the database

Run these commands from the `backend` folder. Stop the server before restoring.

Create a consistent SQLite snapshot in `backend/backups`:

```powershell
npm run db:backup
```

An optional output path can be supplied:

```powershell
npm run db:backup -- .\backups\before-update.sqlite
```

Restore a backup to a **new** database file. The command checks the source
database and refuses to overwrite an existing destination. Replace the example
backup filename with the filename printed by the backup command:

```powershell
npm run db:restore -- .\backups\app-20261204T170000Z.sqlite .\data\restored.sqlite
```

After confirming the restored file is the one you want to use, set
`DATABASE_PATH=.\data\restored.sqlite` in `backend/.env`, then restart the
server. Keep backups on separate storage for protection against disk failure;
the local `backend/backups` directory is excluded from version control but is
not an off-site backup.

## Deploy to Render

The `render.yaml` Blueprint configures a Frankfurt web service with a persistent
SQLite disk. Render requires a paid web-service plan to attach a persistent disk.

1. Put the project in a **private GitHub repository**. Do not upload `.env`,
   `node_modules`, `backend/data`, or backups.
2. In Render, create a new Blueprint and connect that repository. Render reads
   `render.yaml` and prompts you for `ADMIN_USERNAME` and `ADMIN_PASSWORD`.
   Use a unique admin password of at least 16 characters.
3. Wait for the deploy, then check `https://<your-service>.onrender.com/api/health`.

The Render service starts with a new, empty database; local student accounts
and data are not copied. AI marking stays disabled. Keep it disabled until the
Gemini key is configured privately and the consent process explicitly covers
sending student photos to Google. Review the service plan and disk cost in
Render before confirming creation.

## Before a public launch

This is a single-server foundation. Before using real student data, configure
off-site database backups and have the security configuration reviewed. Payment
processing is not connected. Student work images are not stored by the backend.
The page now builds and serves Tailwind CSS locally. Google Fonts and Font
Awesome still load from their CDNs.
Some non-quiz activity award endpoints can still be called directly. Reading
points require a passing comprehension check, but the server cannot prove a
learner physically listened to or read the passage, listened to spelling audio,
or wrote the work in a submitted photo. Spelling answers are disclosed to the
browser only when requested for audio playback.
Existing student accounts, balances, and completed-task records are preserved
as their starting state; new points are awarded by the server. The math-photo
daily award requires a successful AI response; neither image validation nor AI
feedback proves the student's work is correct. AI marking uses Google Gemini
when explicitly enabled. Set `AI_MARKER_ENABLED=true` and
`GEMINI_API_KEY` in the private `backend/.env` only after the privacy notice and
guardian-consent process are ready. The image and question are sent to Google
for marking and are not saved by this site. AI feedback is not a substitute for
a teacher's assessment.

The main page currently contains its JavaScript inline in `index.html`; the
separate `script.js` file is not loaded because it duplicates older page logic.
