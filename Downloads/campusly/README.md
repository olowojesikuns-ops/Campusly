# CAMPUSLY — Nigeria's Student Social Network

**Tagline:** *Connect. Share. Belong.*

CAMPUSLY is a modern, dark-mode-first social networking platform built for students across Federal, State, and Private universities in Nigeria. It combines the fast social feel of X/Twitter with structured university, faculty, department, and academic level communities (100L–600L).

## Tech Stack
- **Framework:** Next.js 14 (App Router) + React 18 + TypeScript
- **Styling:** Tailwind CSS (Dark Navy / Electric Blue design system)
- **Icons:** Lucide React
- **Backend / Database:** Supabase (PostgreSQL, Auth, Storage, Realtime) with full SQL schema in `supabase/schema.sql`
- **Demo Mode:** Works immediately out of the box using `localStorage` persistence so every button, feed tab, post composer, messaging thread, onboarding flow, and admin action is interactive without requiring external credentials.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Connecting Supabase (Production)

1. Create a new Supabase project at [https://supabase.com](https://supabase.com).
2. Run the SQL migration inside `supabase/schema.sql` in the Supabase SQL Editor.
3. Copy `.env.example` to `.env.local` and fill in:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Restart the dev server (`npm run dev`).

## Key Features Included
- **Home Feed:** `For You`, `Following`, and `Trending` tabs with post composer, image/video URL preview, likes, comments, replies, reposts, bookmarks, edit/delete own posts, and reporting.
- **Schools (University Communities):** Federal, State, and Private universities (UNILAG, UI, OAU, Lead City University, Babcock University, LASU). Dedicated university pages with Announcements, Events, Faculties, Departments, and Student Directory.
- **Faculty, Department & Level Communities:** Drill down from University → Faculty → Department → Academic Level (`100L`–`600L`). Example: *Lead City University → Faculty of Basic Medical and Health Sciences → Medical Laboratory Science → 300 Level*.
- **Student Registration & Verification:** Multi-step onboarding wizard distinguishing Registered Users, Verified Students (email/matric verification), University Admins, and Platform Admins.
- **Discover / Explore:** Events, Competitions, Scholarships, Internships, and Trending Discussions with detail views, bookmarking, and sharing.
- **Private Messaging:** Search students, send text & image messages, unread badges, block/report users.
- **Notifications & Global Search:** Unread indicators and cross-entity search (students, universities, faculties, departments, posts, opportunities).
- **Admin & Moderation Dashboard:** Verify students, manage universities/faculties/departments, review reported posts, view platform stats, and manage sponsored ads.
- **Monetisation-Ready:** Clean, non-intrusive sponsored posts/opportunities slot controllable from the Admin dashboard.
