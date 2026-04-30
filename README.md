# Pokédex Lite — Next.js Edition

A full-featured Pokédex app with SSR, OAuth login, and animations.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| **Next.js 14** (App Router) | SSR, routing, API routes |
| **NextAuth.js** | Google + GitHub OAuth |
| **Framer Motion** | Animations & transitions |
| **PokéAPI** | Pokémon data |
| **CSS Modules** | Scoped component styles |

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=lMUsxBhhDe25RAu7hNIyfmCeTRyHiK7TmWVaOYUN4fs=

# Google OAuth
# Get these from https://console.cloud.google.com/
GOOGLE_CLIENT_ID=1056299164263-dtebg25cogs89o2hmmcfccfno285cq6k.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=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

# GitHub OAuth (alternative)
# Get these from https://github.com/settings/developers
GITHUB_CLIENT_ID=Ov23lixWZfPD5OBpSgUK
GITHUB_CLIENT_SECRET=b997288ed12f40e856395064f21869ed70fb5c0f


### 3. Set up OAuth providers

**Google:**
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a project → APIs & Services → Credentials → OAuth 2.0 Client ID
3. Authorized redirect URI: `http://localhost:3000/api/auth/callback/google`

**GitHub:**
1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. New OAuth App
3. Authorization callback URL: `http://localhost:3000/api/auth/callback/github`

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

> **Note:** OAuth login is optional. Users can browse the full Pokédex without signing in.

---

## Build & Deploy

```bash
npm run build
npm start

# Deploy to Vercel (recommended):
# Push to GitHub → import on vercel.com → add env vars in dashboard
```

---

## Features

- **SSR** — First page rendered on the server (fast load, SEO-ready)
- **OAuth** — Sign in with Google or GitHub via NextAuth
- **Animations** — Cards stagger in, modal scales in/out, stat bars animate, sprites float
- **Search** — Live name filtering
- **Type filter** — Multi-select type chips
- **Pagination** — 20 per page
- **Favorites** — Persisted in localStorage, shown as badge count

---

## Project Structure

```
src/
  app/
    page.js                        ← SSR homepage
    layout.js                      ← Root layout + fonts
    globals.css
    login/page.js                  ← Login page
    api/auth/[...nextauth]/route.js ← NextAuth handler
  components/
    SessionWrapper.js              ← Client wrapper for NextAuth
    Header.jsx                     ← Nav with auth user menu
    PokedexClient.jsx              ← Main client UI
    PokemonCard.jsx                ← Card with stagger animation
    PokemonModal.jsx               ← Detail modal with animated stats
    LoginClient.jsx                ← OAuth login page
    SearchBar, TypeFilter, Pagination, Spinner
  hooks/
    usePokemonList.js
    usePokemonDetail.js
    useFavorites.js
  utils/
    typeColors.js
```
