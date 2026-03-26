# 🎂 Happy Birthday — Full Stack

A full-stack Happy Birthday website with:
- 🎉 **Visitor Counter** — counts every unique visit
- 💌 **Birthday Guestbook** — visitors can leave wishes, stored on the server
- 🎵 Music player, confetti, typed animations (all original features kept intact)

---

## 📁 Project Structure

```
happy-birthday-fullstack/
├── server.js          ← Express backend (API + static file serving)
├── package.json
├── data/
│   ├── wishes.json    ← Guestbook messages (auto-created)
│   └── visitors.json  ← Visitor count (auto-created)
└── public/            ← All frontend files
    ├── index.html
    ├── style.css
    ├── music.mp3
    ├── css/           ← Put bootstrap.min.css here
    ├── js/            ← Put jquery.min.js, typed.min.js, script.js here
    │   └── app.js     ← New: API integration
    └── img/           ← Put banner.png, cake.gif, back.png, Balloon-Border.png here
```

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Add missing assets

Copy these files from your original project into `public/`:
- `public/css/bootstrap.min.css`
- `public/js/jquery.min.js`
- `public/js/typed.min.js`
- `public/js/script.js`
- `public/img/banner.png`
- `public/img/cake.gif`
- `public/img/back.png`
- `public/img/Balloon-Border.png`

### 3. Start the server

```bash
npm start
```

Open **http://localhost:3000** in your browser.

For development with auto-reload:
```bash
npm run dev
```

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/visitors` | Increment & return visitor count |
| GET | `/api/wishes` | Get all birthday wishes |
| POST | `/api/wishes` | Submit a new wish `{ name, message }` |
| DELETE | `/api/wishes/:id` | Delete a wish by ID |

---

## ☁️ Deploy to the Web

**Render.com (free):**
1. Push to GitHub
2. Create a new Web Service on render.com
3. Build command: `npm install`
4. Start command: `node server.js`

**Railway.app (free tier):**
1. Push to GitHub
2. Connect repo on railway.app — it auto-detects Node.js
