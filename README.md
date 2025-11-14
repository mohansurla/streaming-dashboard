# 🎬 Streaming Dashboard (Next.js 14 + TypeScript + Tailwind)

A simple streaming dashboard built using **Next.js App Router**, **TypeScript**, and **Tailwind CSS**, powered by the **TMDB API**.

This project displays:

- A hero banner
- Horizontal movie rows
- Movie detail pages with dynamic routing

---

## 📦 Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone <your-repo-url>
cd <your-project-folder>
```

### 2️⃣ Install dependencies

```bash
pnpm install
```

### 3️⃣ Create `.env.local` (required)

Since the TMDB API key is **not included** in the repo (for security),
create a file named `.env.local` in the project root:

```env
TMDB_API_KEY=your_tmdb_api_key_here
TMDB_BASE_URL=https://api.themoviedb.org/3
```

You can get an API key by creating an account at:
👉 [https://www.themoviedb.org/]

No need for any other environment variables.

---

## ▶️ Run the development server

```bash
pnpm dev
```

Visit:
[http://localhost:3000]

---

## 🛠 Build for production

```bash
pnpm build
pnpm start
```

---

## 🌐 Deployment

Deployed on **Vercel**.
Make sure to set the same environment variable (`TMDB_API_KEY`) in your Vercel dashboard.

## 🚀 Live Demo

**Vercel Deployment:**  
👉 https://your-vercel-url.vercel.app/

---

## 👨‍💻 Author

Built by **Mohan** as part of a learning assignment.
