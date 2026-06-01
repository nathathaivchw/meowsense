# 🐱 MeowSense – Cat Behavior Insight System

A production-quality virtual cat companion web application built with Next.js 15, Supabase, and OpenAI.

## Tech Stack

- **Next.js 15** (App Router, Server Actions)
- **TypeScript** — fully type-safe
- **Tailwind CSS** — utility-first styling
- **shadcn/ui** — component library
- **Supabase** — database + authentication
- **OpenAI GPT-4o-mini** — AI cat chat

---

## Features

- 🐱 **Virtual Cat Companion** — Monitor hunger, mood, and energy in real time
- 🍽️ **Interactive Actions** — Feed, Play, Pet, and Sleep actions with state effects
- 💬 **AI Cat Chat** — Conversational AI that responds in character based on cat state
- 📊 **Activity History** — Full log with pagination, filtering, and sorting
- 🍴 **Food Recommendations** — Contextual food cards based on hunger/mood
- 🔐 **Authentication** — Secure sign up/login with Supabase Auth
- ⏰ **Hourly Decay Simulation** — Cat stats decrease over time via Vercel Cron

---

## Getting Started

### 1. Clone and Install

```bash
git clone <repo-url>
cd meowsense
npm install
```

### 2. Set Up Environment Variables

Copy the example file and fill in your credentials:

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
OPENAI_API_KEY=your_openai_api_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
CRON_SECRET=your_random_secret_string
```

### 3. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to the **SQL Editor** in your Supabase dashboard
3. Run the contents of `supabase/schema.sql`
4. Copy your **Project URL** and **Anon Key** from Project Settings → API

### 4. Set Up OpenAI

1. Get an API key from [platform.openai.com](https://platform.openai.com)
2. Add it to `.env.local`

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Project Structure

```
meowsense/
├── app/
│   ├── (protected)/          # Auth-required pages
│   │   ├── dashboard/        # Main dashboard
│   │   ├── chat/             # AI cat chat
│   │   └── history/          # Activity history
│   ├── api/
│   │   ├── cat/
│   │   │   ├── action/       # POST: perform cat action
│   │   │   ├── create/       # POST: create cat for new user
│   │   │   └── logs/         # GET: paginated activity logs
│   │   ├── chat/             # POST: send chat message
│   │   └── cron/simulate/    # POST: hourly stat decay (cron)
│   ├── auth/callback/        # Supabase auth callback
│   ├── login/                # Login page
│   ├── register/             # Register page
│   └── page.tsx              # Landing page
├── components/
│   ├── cat/                  # Cat-specific components
│   │   ├── cat-avatar.tsx
│   │   ├── status-bars.tsx
│   │   ├── action-buttons.tsx
│   │   ├── activity-feed.tsx
│   │   └── food-recommendations.tsx
│   ├── layout/
│   │   └── nav.tsx
│   └── ui/                   # shadcn/ui components
├── hooks/
│   ├── use-cat.ts
│   └── use-toast.ts
├── lib/
│   ├── utils.ts              # Helpers, status mapping
│   └── openai.ts             # OpenAI client + prompt
├── services/
│   ├── cat.ts                # Cat CRUD + actions
│   └── chat.ts               # Chat service
├── supabase/
│   ├── client.ts             # Browser Supabase client
│   ├── server.ts             # Server Supabase client
│   ├── middleware.ts         # Auth session updater
│   └── schema.sql            # Database schema
├── types/
│   ├── index.ts              # Domain types
│   └── supabase.ts           # Database types
├── middleware.ts             # Next.js middleware (route protection)
└── vercel.json               # Cron job config
```

---

## Cat Mechanics

### Stats (0–100)

| Stat    | Range  | Status    |
|---------|--------|-----------|
| Hunger  | 61–100 | Full      |
| Hunger  | 21–60  | Normal    |
| Hunger  | 0–20   | Hungry    |
| Mood    | 71–100 | Happy     |
| Mood    | 31–70  | Neutral   |
| Mood    | 0–30   | Sad       |
| Energy  | 61–100 | Energetic |
| Energy  | 21–60  | Normal    |
| Energy  | 0–20   | Tired     |

### Actions

| Action | Condition     | Effect                        |
|--------|---------------|-------------------------------|
| Feed   | Hunger < 100  | Hunger +30, Mood +5           |
| Play   | Energy ≥ 20   | Mood +20, Energy -15          |
| Pet    | Always        | Mood +10                      |
| Sleep  | Energy ≤ 50   | Hunger -5, Mood +5, Energy +30|

### Hourly Decay (Cron)

Every hour: Hunger -10, Mood -5, Energy -5

---

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import to Vercel
3. Add all environment variables
4. Deploy — cron job runs automatically

### Environment Variables for Production

Add to your Vercel project settings:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `OPENAI_API_KEY`
- `NEXT_PUBLIC_APP_URL` (your production URL)
- `CRON_SECRET` (any random string to secure the cron endpoint)

---

## Database Schema

See `supabase/schema.sql` for the full schema with RLS policies and indexes.

---

Made with 🧡 for cat lovers everywhere.
