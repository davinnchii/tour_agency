# Free hosting setup

The app runs entirely on free tiers:

| Part | Host | Free tier notes |
|---|---|---|
| Database | MongoDB Atlas **M0** | 512 MB, shared cluster, no card required |
| API (`backend/`) | Vercel (Hobby) serverless function | No sleep; ~1 s cold start |
| Frontend (`frontend/`) | GitHub Pages | Built and published by `.github/workflows/deploy-frontend.yml` |

## 1. Database — MongoDB Atlas
1. Sign up at https://www.mongodb.com/cloud/atlas/register and create a free **M0** cluster.
2. *Database Access* → add a user with a password.
3. *Network Access* → add `0.0.0.0/0` (Vercel has no fixed IPs).
4. *Connect → Drivers* → copy the connection string and add the database name, e.g.
   `mongodb+srv://USER:PASS@cluster0.xxxxx.mongodb.net/tour_agency?retryWrites=true&w=majority`

## 2. API — Vercel
1. Sign in to https://vercel.com with GitHub → **Add New → Project** → import `tour_agency` again as a *second* project (e.g. `tour-agency-api`). Your existing `tour-agency` Vercel project builds the frontend, so leave it as is.
2. **Root Directory**: `backend`. Framework preset: *Other*. Leave build settings empty.
3. Environment variables:
   - `MONGO_URI` = the Atlas string from step 1
   - `JWT_SECRET` = any long random string
   - `SEED_ON_START` = `true` (fills the empty DB with the demo operator/agent and tours on first request; set back to `false` afterwards)
   - `CORS_ORIGINS` = `https://davinnchii.github.io` (optional; empty allows all)
4. Deploy, then open `https://<project>.vercel.app/api/health` — it should return `{"status":"ok"}`.

## 3. Frontend — GitHub Pages
1. Repo **Settings → Secrets and variables → Actions → Variables** → add `VITE_API_URL` = `https://<project>.vercel.app` (no trailing slash, no `/api`).
2. **Actions → Deploy frontend to GitHub Pages → Run workflow** (it also runs on every push to `main` that touches `frontend/`).
3. **Settings → Pages**: source = *Deploy from a branch*, branch `gh-pages`, folder `/ (root)` (already the case).

If you also keep the frontend on the existing `tour-agency` Vercel project, add the same `VITE_API_URL` there under *Settings → Environment Variables* and redeploy.

Demo logins after seeding: `operator@example.com` / `123456`, `agent@example.com` / `123456`.

## Local development
```bash
cd backend && cp .env.example .env && npm install && npm run dev
cd frontend && npm install && npm run dev   # uses http://localhost:5000 by default
```
