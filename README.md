# Shravani Rudrawar — Portfolio

Responsive Next.js + Tailwind CSS portfolio backed by Supabase for dynamic Projects, Skills, Experience, Resume Storage, and Contact Form submissions.

## Supabase Setup

1. Create a Supabase project (or use an existing one).
2. Open the **SQL Editor** in your Supabase Dashboard and run [`supabase/schema.sql`](./supabase/schema.sql).
   - Creates `projects`, `skills`, `experience`, and `contact_messages` tables with Row Level Security (RLS) policies.
   - Seeds your initial projects, skills, and experience rows.
   - Creates a public `resumes` Storage bucket with public read access.
3. Upload your resume PDF to **Storage → `resumes`** as `Shravani_Rudrawar_Resume.pdf` (or match the filename set in `.env.local`).
4. Copy `.env.example` to `.env.local` and fill in your Supabase project credentials:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
NEXT_PUBLIC_RESUME_BUCKET=resumes
NEXT_PUBLIC_RESUME_FILE=Shravani_Rudrawar_Resume.pdf
```

## Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).
