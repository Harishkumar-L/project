# Harishkumar Portfolio — Full Stack (Node.js + Express + MongoDB)

## What's in here
- `server.js` — Express server, serves your site and the API
- `routes/contact.js`, `models/Contact.js` — contact form backend (saves messages to MongoDB)
- `public/` — your existing pages (about.html, frontend.html, project.html, contact.html) plus `contact-form.js`
- `.env.example` — copy to `.env` and fill in your real values (never upload `.env` to GitHub)

**Missing on purpose:** your background image (`abstract-black-lines-geometric-background_677411-2748.avif`), your two WhatsApp photos, and `images.png` weren't part of the files you gave me. Drop them into `public/` before deploying, using the exact filenames referenced in the HTML.

---

## 1. Run it locally

```bash
cd portfolio
npm install
cp .env.example .env
```

Edit `.env`:
- `MONGODB_URI` — get this free from MongoDB Atlas (steps below)
- `ADMIN_KEY` — make up any secret word

Then:
```bash
npm start
```
Visit `http://localhost:3000`. Submit the contact form — it should say "Thanks for reaching out..." and the message is now saved in MongoDB.

To see saved messages: `http://localhost:3000/api/contact?key=YOUR_ADMIN_KEY`

---

## 2. Create a free MongoDB database (MongoDB Atlas)

1. Go to https://www.mongodb.com/cloud/atlas/register and sign up (free).
2. Create a free "M0" cluster (any provider/region is fine).
3. Under **Database Access**, create a database user with a username/password.
4. Under **Network Access**, add IP address `0.0.0.0/0` (allow access from anywhere) — needed since Render's servers don't have a fixed IP.
5. Click **Connect** → **Drivers**, copy the connection string. It looks like:
   `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`
6. Add `/portfolioDB` before the `?` so it saves into a database named `portfolioDB`:
   `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/portfolioDB?retryWrites=true&w=majority`
7. This full string is your `MONGODB_URI`.

---

## 3. Put the project on GitHub

```bash
git init
git add .
git commit -m "Portfolio with Node.js + MongoDB backend"
```
Create a new repo on https://github.com/new, then:
```bash
git remote add origin https://github.com/<your-username>/<repo-name>.git
git branch -M main
git push -u origin main
```

---

## 4. Deploy for free on Render (gives you a real public link)

1. Go to https://render.com and sign up (you can sign in with GitHub).
2. Click **New +** → **Web Service**.
3. Connect your GitHub repo.
4. Settings:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free
5. Under **Environment Variables**, add:
   - `MONGODB_URI` = (the string from step 2)
   - `ADMIN_KEY` = (your secret word)
6. Click **Create Web Service**. Render will build and deploy it (takes a few minutes).
7. When it's done, Render gives you a live URL like:
   `https://harishkumar-portfolio.onrender.com`

That URL is your finished, hosted, full-stack website — share that link.

**Note:** Render's free tier "sleeps" after 15 minutes of no traffic and takes ~30–50 seconds to wake up on the next visit. That's normal for a free plan, not a bug.

---

## Alternative host: Railway
If you'd rather use https://railway.app, the steps are nearly identical: connect the GitHub repo, add the same two environment variables, and it auto-detects `npm start`.
