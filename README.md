# 🧠 Braincell Bank

A two-player app for Dev and Tejasree to chat and share braincells.

## Passwords
- **Tejasree:** `oooh`
- **Dev:** `aysheri`

---

## How to Run Locally (for testing)

```bash
npm install
npm start
# open http://localhost:3000
```

---

## Hosting Guide: GitHub + Render

### Step 1 — Push to GitHub

1. Go to [github.com](https://github.com) → **New repository**
2. Name it something like `braincell-bank`, set to **Public** (or Private)
3. On your machine, open a terminal in the project folder and run:

```bash
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/braincell-bank.git
git push -u origin main
```

---

### Step 2 — Deploy on Render

1. Go to [render.com](https://render.com) and sign up (free tier works!)
2. Click **New → Web Service**
3. Connect your GitHub account and select the `braincell-bank` repo
4. Fill in the settings:
   - **Name:** braincell-bank (or anything)
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** Free
5. Click **Create Web Service** — Render will build and deploy it!
6. After a minute or two, you'll get a URL like `https://braincell-bank.onrender.com`

> ⚠️ **Note on free tier:** Render's free tier spins down after inactivity. The first load after a while may take ~30 seconds to wake up. If you want it always-on, upgrade to the $7/month plan.

---

### Step 3 — Share the URL

Send `https://your-app.onrender.com` to Tejasree.
That's it — you're live! 🎉

---

## Data Storage

The app stores data in a `data.json` file on the server. This means:
- Messages persist across logins ✅
- Braincell counts persist ✅
- The file is created automatically on first run ✅

> ⚠️ Render's free tier has **ephemeral storage** — the file resets if the service restarts. For persistent storage on free tier, you can add a free database (like Render's PostgreSQL or a free MongoDB Atlas cluster). Let Dev know if you want that upgrade!

---

## Features

- 🔐 Password login (no usernames visible in code)
- 💡 5 braincell bulbs per player (Tejasree starts with 2, Dev with 1)
- 💬 Real-time chat (last 20 messages stored)
- 🧠 Share braincells with each other
- 🔄 "Stop sharing" returns the braincell to original owner
- 🎨 Hand-drawn cartoon UI using p5.js
