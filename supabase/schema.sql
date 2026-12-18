-- ============================================================
-- Shravani Rudrawar Portfolio - Supabase Schema & Seed Data
-- Run this script once in your Supabase SQL Editor.
-- ============================================================

-- 1. Projects Table
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  number_label text not null default '01',
  title text not null,
  category text not null,
  description text not null,
  tech_stack text not null,
  image_url text not null default '/images/project-wall-crack.png',
  images text[] not null default '{}',
  project_url text not null,
  metric_badge text default '90%+ Accuracy',
  sort_order integer not null default 0,
  is_featured boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.projects add column if not exists images text[] not null default '{}';
alter table public.projects add column if not exists metric_badge text default '90%+ Accuracy';

alter table public.projects enable row level security;

drop policy if exists "Public can view projects" on public.projects;
create policy "Public can view projects"
  on public.projects
  for select
  using (true);

-- 2. Skills Table
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null check (category in ('core', 'secondary', 'hero')),
  proficiency integer check (proficiency between 0 and 100),
  icon_url text,
  badge_text text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.skills enable row level security;

drop policy if exists "Public can view skills" on public.skills;
create policy "Public can view skills"
  on public.skills
  for select
  using (true);

-- 3. Experience Table
create table if not exists public.experience (
  id uuid primary key default gen_random_uuid(),
  role text not null,
  company text not null,
  period text not null,
  location text,
  highlights text[] not null default '{}',
  is_current boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.experience enable row level security;

drop policy if exists "Public can view experience" on public.experience;
create policy "Public can view experience"
  on public.experience
  for select
  using (true);

-- 4. Education Table
create table if not exists public.education (
  id uuid primary key default gen_random_uuid(),
  degree text not null,
  institution text not null,
  location text,
  period text not null,
  gpa text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.education enable row level security;

drop policy if exists "Public can view education" on public.education;
create policy "Public can view education"
  on public.education
  for select
  using (true);

-- 5. Certifications Table
create table if not exists public.certifications (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  issuer text not null,
  issue_date text not null,
  subtitle text,
  image_url text,
  credential_url text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.certifications add column if not exists subtitle text;

alter table public.certifications enable row level security;

drop policy if exists "Public can view certifications" on public.certifications;
create policy "Public can view certifications"
  on public.certifications
  for select
  using (true);

-- 6. Contact Messages Table
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text,
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

grant insert on public.contact_messages to anon, authenticated;

drop policy if exists "Anyone can submit contact messages" on public.contact_messages;
drop policy if exists "Allow public insert" on public.contact_messages;
create policy "Allow public insert"
  on public.contact_messages
  for insert
  to anon, authenticated
  with check (true);

-- 5. Public Storage Bucket for Resumes
insert into storage.buckets (id, name, public)
values ('resumes', 'resumes', true)
on conflict (id) do update set public = true;

drop policy if exists "Public can download resumes" on storage.objects;
create policy "Public can download resumes"
  on storage.objects
  for select
  using (bucket_id = 'resumes');

-- ============================================================
-- Seed Initial Portfolio Data (Idempotent)
-- ============================================================

-- Seed Projects
insert into public.projects (number_label, title, category, description, tech_stack, image_url, images, project_url, metric_badge, sort_order, is_featured)
select v.number_label, v.title, v.category, v.description, v.tech_stack, v.image_url, v.images, v.project_url, v.metric_badge, v.sort_order, v.is_featured
from (values
  (
    '01',
    'Wall Crack Detection',
    'Computer Vision & ML',
    E'Automates structural surface inspection by classifying wall and concrete images for cracks across a 30,000-image dataset.\nEngineered HOG feature extraction with OpenCV and scikit-image alongside tuned Random Forest models achieving 91.37% accuracy.\nServed real-time crack predictions and confidence scores through an interactive Streamlit web app.',
    'Python, OpenCV, Scikit-learn, scikit-image, Streamlit',
    '/Projects/wall_crack_detaction_1.jpg',
    array[
      '/Projects/wall_crack_detaction_1.jpg',
      '/Projects/wall_crack_detection_2.jpg',
      '/Projects/wall_crack_detection_3.jpg',
      '/Projects/wall_crack_detection_4.jpg',
      '/Projects/wall_crack_detection_5.jpg'
    ],
    'https://github.com/shravaniR14/wall-crack-detection',
    '91.37% Accuracy',
    1,
    true
  ),
  (
    '02',
    'MoviQ',
    'Hybrid Movie Recommender',
    E'Solves cold-start and relevance gaps in film discovery by blending collaborative filtering and content-based signals.\nBuilt multilingual semantic search and generative AI recommendations using FastAPI, scikit-learn, and Qdrant vector search with 90%+ relevance accuracy.\nDeployed the end-to-end recommendation system on Vercel.',
    'Python, FastAPI, scikit-learn, Qdrant, Generative AI, Vercel',
    '/Projects/MOVIQ_Recommendation_System_1.png',
    array[
      '/Projects/MOVIQ_Recommendation_System_1.png',
      '/Projects/MOVIQ_Recommendation_System_2.png',
      '/Projects/MOVIQ_Recommendation_System_3.png'
    ],
    'https://github.com/shravaniR14/MoviQ-recommendation-system',
    '90%+ Accuracy',
    2,
    true
  ),
  (
    '03',
    'ConstructIQ',
    'AI Skill & Behaviour Assessment',
    E'Automates technical screening and proctoring for site engineers to prevent malpractice and speed up candidate evaluation.\nGenerates MCQ and descriptive questions via Groq LLM APIs while monitoring webcam feeds with OpenCV and MediaPipe at 90%+ detection accuracy.\nBuilt modular FastAPI backend services and containerised the platform with Docker.',
    'Python, FastAPI, OpenCV, MediaPipe, Groq LLM APIs, Docker',
    '/Projects/Construct_IQ1.png',
    array[
      '/Projects/Construct_IQ1.png',
      '/Projects/Construct_IQ2.png',
      '/Projects/Construct_IQ3.png',
      '/Projects/Construct_IQ4.png'
    ],
    'https://github.com/shravaniR14/ConstructIQ-AI-Assessment',
    '90%+ Accuracy',
    3,
    true
  ),
  (
    '04',
    'Multi-Method Authentication & Security System',
    'Full-Stack Web Security',
    E'Built Mobile OTP, Email/Password, Email OTP, and Google OAuth 2.0 flows with Next.js, TypeScript, and Supabase Auth.\nImplemented PostgreSQL Row Level Security (RLS), automated profile triggers, and protected routes.\nIntegrated Resend SMTP and user-scoped Supabase Storage.',
    'Next.js, TypeScript, Supabase, PostgreSQL, RLS, Google OAuth, Resend SMTP, Tailwind CSS',
    '/Projects/Authentication_1.png',
    array[
      '/Projects/Authentication_1.png',
      '/Projects/Authentication_2.png',
      '/Projects/Autnetication_3.png',
      '/Projects/Authentication_4.png',
      '/Projects/Authentication_5.png'
    ],
    'https://github.com/shravaniR14/authentication-project-',
    '4 Auth Flows & Enterprise RLS',
    4,
    true
  )
) as v(number_label, title, category, description, tech_stack, image_url, images, project_url, metric_badge, sort_order, is_featured)
where not exists (
  select 1 from public.projects p where p.title = v.title
);

update public.projects as p
set
  description = v.description,
  tech_stack = v.tech_stack,
  image_url = v.image_url,
  images = v.images,
  metric_badge = v.metric_badge,
  sort_order = v.sort_order
from (values
  (
    'Wall Crack Detection',
    E'Automates structural surface inspection by classifying wall and concrete images for cracks across a 30,000-image dataset.\nEngineered HOG feature extraction with OpenCV and scikit-image alongside tuned Random Forest models achieving 91.37% accuracy.\nServed real-time crack predictions and confidence scores through an interactive Streamlit web app.',
    'Python, OpenCV, Scikit-learn, scikit-image, Streamlit',
    '/Projects/wall_crack_detaction_1.jpg',
    array[
      '/Projects/wall_crack_detaction_1.jpg',
      '/Projects/wall_crack_detection_2.jpg',
      '/Projects/wall_crack_detection_3.jpg',
      '/Projects/wall_crack_detection_4.jpg',
      '/Projects/wall_crack_detection_5.jpg'
    ],
    '91.37% Accuracy',
    1
  ),
  (
    'MoviQ',
    E'Solves cold-start and relevance gaps in film discovery by blending collaborative filtering and content-based signals.\nBuilt multilingual semantic search and generative AI recommendations using FastAPI, scikit-learn, and Qdrant vector search with 90%+ relevance accuracy.\nDeployed the end-to-end recommendation system on Vercel.',
    'Python, FastAPI, scikit-learn, Qdrant, Generative AI, Vercel',
    '/Projects/MOVIQ_Recommendation_System_1.png',
    array[
      '/Projects/MOVIQ_Recommendation_System_1.png',
      '/Projects/MOVIQ_Recommendation_System_2.png',
      '/Projects/MOVIQ_Recommendation_System_3.png'
    ],
    '90%+ Accuracy',
    2
  ),
  (
    'ConstructIQ',
    E'Automates technical screening and proctoring for site engineers to prevent malpractice and speed up candidate evaluation.\nGenerates MCQ and descriptive questions via Groq LLM APIs while monitoring webcam feeds with OpenCV and MediaPipe at 90%+ detection accuracy.\nBuilt modular FastAPI backend services and containerised the platform with Docker.',
    'Python, FastAPI, OpenCV, MediaPipe, Groq LLM APIs, Docker',
    '/Projects/Construct_IQ1.png',
    array[
      '/Projects/Construct_IQ1.png',
      '/Projects/Construct_IQ2.png',
      '/Projects/Construct_IQ3.png',
      '/Projects/Construct_IQ4.png'
    ],
    '90%+ Accuracy',
    3
  ),
  (
    'Multi-Method Authentication & Security System',
    E'Built Mobile OTP, Email/Password, Email OTP, and Google OAuth 2.0 flows with Next.js, TypeScript, and Supabase Auth.\nImplemented PostgreSQL Row Level Security (RLS), automated profile triggers, and protected routes.\nIntegrated Resend SMTP and user-scoped Supabase Storage.',
    'Next.js, TypeScript, Supabase, PostgreSQL, RLS, Google OAuth, Resend SMTP, Tailwind CSS',
    '/Projects/Authentication_1.png',
    array[
      '/Projects/Authentication_1.png',
      '/Projects/Authentication_2.png',
      '/Projects/Autnetication_3.png',
      '/Projects/Authentication_4.png',
      '/Projects/Authentication_5.png'
    ],
    '4 Auth Flows & Enterprise RLS',
    4
  )
) as v(title, description, tech_stack, image_url, images, metric_badge, sort_order)
where p.title = v.title;

-- Seed Core & Secondary Skills
insert into public.skills (name, category, proficiency, icon_url, badge_text, sort_order)
select * from (values
  -- Hero Pills
  ('Python', 'hero', null, null, null, 1),
  ('TensorFlow', 'hero', null, null, null, 2),
  ('Power BI', 'hero', null, null, null, 3),
  ('Docker', 'hero', null, null, null, 4),
  ('Vercel', 'hero', null, null, null, 5),
  ('Supabase', 'hero', null, null, null, 6),

  -- Core Skills (Progress Bars)
  ('Python', 'core', 90, '/images/logos/python.png', null, 1),
  ('scikit-learn', 'core', 88, null, null, 2),
  ('TensorFlow', 'core', 74, '/images/logos/tensorflow.png', null, 3),
  ('pandas', 'core', 88, null, null, 4),
  ('Power BI', 'core', 70, '/images/logos/powerbi.png', null, 5),
  ('Streamlit', 'core', 82, null, null, 6),
  ('React', 'core', 65, '/images/logos/react.png', null, 7),
  ('PostgreSQL', 'core', 78, '/images/logos/postgresql.png', null, 8),
  ('Docker', 'core', 75, '/images/logos/docker.png', null, 9),

  -- More Technologies from CV
  ('Hugging Face', 'secondary', null, null, null, 1),
  ('NumPy', 'secondary', null, null, null, 2),
  ('Flask', 'secondary', null, null, null, 3),
  ('FastAPI', 'secondary', null, '/images/logos/fastapi.png', null, 4),
  ('Next.js', 'secondary', null, null, null, 5),
  ('MySQL', 'secondary', null, null, null, 6),
  ('MongoDB', 'secondary', null, null, null, 7),
  ('Git / GitHub', 'secondary', null, null, null, 8),
  ('Google Cloud', 'secondary', null, null, null, 9),
  ('Jupyter Notebook', 'secondary', null, null, null, 10),
  ('R', 'secondary', null, null, null, 11),
  ('C', 'secondary', null, null, null, 12),
  ('SQL', 'secondary', null, null, null, 13),
  ('OpenCV', 'secondary', null, null, null, 14),
  ('LangChain', 'secondary', null, null, null, 15),
  ('MediaPipe', 'secondary', null, null, null, 16),
  ('TypeScript', 'secondary', null, null, null, 17),
  ('Resend', 'secondary', null, null, null, 18),
  ('scikit-image', 'secondary', null, null, null, 19),
  ('Joblib', 'secondary', null, null, null, 20),
  ('Google OAuth', 'secondary', null, null, null, 21),
  ('Supabase', 'secondary', null, '/images/logos/supabase.png', null, 22),
  ('Groq', 'secondary', null, '/images/logos/groq.png', null, 23),
  ('Vercel', 'secondary', null, '/images/logos/vercel.png', null, 24),
  ('Qdrant', 'secondary', null, '/images/logos/qdrant.png', null, 25)
) as v(name, category, proficiency, icon_url, badge_text, sort_order)
where not exists (select 1 from public.skills);

-- Seed Experience
insert into public.experience (role, company, period, location, highlights, is_current, sort_order)
select * from (values
  (
    'AI Engineer Intern',
    'Foxscan',
    'Aug 2026 – Present',
    'Remote / Pune',
    array[
      'Designed and built end-to-end AI/ML applications across computer vision, LLM-based NLP and secure backends.',
      'Trained, tuned and evaluated machine learning models; built REST APIs and SQL-backed services with FastAPI.',
      'Containerised applications with Docker and managed code with Git/GitHub.'
    ],
    true,
    1
  ),
  (
    'Associate Intern',
    'Passion Infotech Pvt. Ltd.',
    'Apr 2025 – Jun 2025',
    'Pune',
    array[
      'Contributed to a Universal Ethical AI Assistant that returns relevant ethical quotes for a search term.',
      'Built the Streamlit frontend and cleaned and preprocessed the quotes dataset.'
    ],
    false,
    2
  )
) as v(role, company, period, location, highlights, is_current, sort_order)
where not exists (select 1 from public.experience);

-- Seed Education
insert into public.education (degree, institution, location, period, gpa, sort_order)
select * from (values
  (
    'Bachelor of Computer Applications (BCA) in Data Science',
    'Sri Balaji University',
    'Pune',
    '2023 – 2026',
    '8.27',
    1
  )
) as v(degree, institution, location, period, gpa, sort_order)
where not exists (select 1 from public.education);

-- Seed Certifications (Replace credential_url with LinkedIn share links if desired)
delete from public.certifications
where image_url is null
  and title in (
    'PyTorch Essential Training: Deep Learning',
    'NLP for Speech and Text',
    'Understanding Generative AI for Tech Leaders'
  );

insert into public.certifications (title, issuer, issue_date, subtitle, image_url, credential_url, sort_order)
select v.title, v.issuer, v.issue_date, v.subtitle, v.image_url, v.credential_url, v.sort_order
from (values
  (
    'Tantra Udgama 2K25 – Insight Innovators Challenge',
    'Techno Tuner Club & SCS, SBUP',
    'March 2025',
    'Certificate of Participation · Intercollegiate Competition',
    '/certificates/tandraudgama.jpg',
    '/certificates/tandraudgama.jpg',
    1
  ),
  (
    'Data Analysis Using Spark',
    'Sri Balaji University, Pune',
    'July 2025',
    'Certificate of Appreciation · School of Computer Studies',
    '/certificates/Adobe Scan 09 Jun 2026_1 1.jpg',
    '/certificates/Adobe Scan 09 Jun 2026_1 1.jpg',
    2
  ),
  (
    'CodeFusion 2K25 – Finalist',
    'Sri Balaji University, Pune',
    'January 2025',
    'Certificate of Appreciation · College-level technical event',
    '/certificates/Adobe Scan 09 Jun 2026 1_1.jpg',
    '/certificates/Adobe Scan 09 Jun 2026 1_1.jpg',
    3
  ),
  (
    'TensorFlow for Beginners: Basic Binary Image Classification',
    'Coursera Project Network',
    'Feb 2026',
    'Guided Project · Binary image classification with TensorFlow',
    '/certificates/Screenshot (1274).png',
    'https://coursera.org/verify/2560PJV22XZZ',
    4
  ),
  (
    'NLP: Twitter Sentiment Analysis',
    'Coursera Project Network',
    'Mar 2026',
    'Guided Project · Twitter sentiment analysis with NLP',
    '/certificates/Screenshot (1275).png',
    'https://coursera.org/verify/NH7X3GHJJA8B',
    5
  ),
  (
    'PyTorch Essential Training: Deep Learning',
    'LinkedIn Learning',
    'Mar 2026',
    'Course completed · PyTorch, Deep Learning & AI',
    '/certificates/Screenshot (1271).png',
    'https://www.linkedin.com/learning/',
    6
  ),
  (
    'Natural Language Processing for Speech and Text: From Beginner to Advanced',
    'LinkedIn Learning',
    'Jan 2026',
    'Course completed · Natural Language Processing (NLP) & AI',
    '/certificates/Screenshot (1272).png',
    'https://www.linkedin.com/learning/',
    7
  ),
  (
    'Python for Data Science and Machine Learning Essential Training Part 1',
    'LinkedIn Learning',
    'Feb 2025',
    'Course completed · Python, Machine Learning & AI',
    '/certificates/Screenshot (1273).png',
    'https://www.linkedin.com/learning/',
    8
  ),
  (
    'Understanding Generative AI for Tech Leaders',
    'LinkedIn Learning',
    'Feb 2026',
    'Learning Path · Generative AI, Responsible AI & Tech Leadership',
    '/certificates/Screenshot (1270).png',
    'https://www.linkedin.com/learning/',
    9
  )
) as v(title, issuer, issue_date, subtitle, image_url, credential_url, sort_order)
where not exists (
  select 1 from public.certifications c where c.title = v.title
);

update public.certifications as c
set sort_order = v.sort_order
from (values
  ('Tantra Udgama 2K25 – Insight Innovators Challenge', 1),
  ('Data Analysis Using Spark', 2),
  ('CodeFusion 2K25 – Finalist', 3),
  ('TensorFlow for Beginners: Basic Binary Image Classification', 4),
  ('NLP: Twitter Sentiment Analysis', 5),
  ('PyTorch Essential Training: Deep Learning', 6),
  ('Natural Language Processing for Speech and Text: From Beginner to Advanced', 7),
  ('Python for Data Science and Machine Learning Essential Training Part 1', 8),
  ('Understanding Generative AI for Tech Leaders', 9)
) as v(title, sort_order)
where c.title = v.title;
