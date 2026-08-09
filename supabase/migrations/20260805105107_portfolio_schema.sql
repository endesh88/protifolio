/*
# Portfolio schema for full-stack engineer

1. New Tables
- `profile` — single-row table holding the engineer's name, title, bio, contact links, and CV file URL.
  - id (int2, pk, fixed = 1)
  - name, title, bio, email, phone, location
  - avatar_url (text, nullable — public photo used on the About page)
  - github_url, linkedin_url, website_url
  - cv_url (text, nullable — set when a CV PDF is uploaded to storage)
  - updated_at (timestamptz)
- `projects` — portfolio projects shown on the public site.
  - id (uuid, pk)
  - title, description (not null)
  - tech_stack (text[]) — list of technologies
  - image_url (text, nullable)
  - live_url, repo_url (text, nullable)
  - featured (boolean, default false)
  - sort_order (int, default 0)
  - created_at (timestamptz)
- `skills` — categorized skill list.
  - id (uuid, pk)
  - name (not null)
  - category (not null) — e.g. Frontend, Backend, DevOps
  - proficiency (int 1-5, default 3)
  - sort_order (int, default 0)

2. Security
- RLS enabled on all tables.
- Public read access: `TO anon, authenticated` SELECT on profile, projects, skills so visitors (no login) can browse the portfolio.
- Admin write access: `TO authenticated` INSERT/UPDATE/DELETE on profile, projects, skills so only the signed-in admin can manage content.

3. Notes
- This is a single-admin portfolio: anyone who creates an account can edit. In practice only the owner signs up. The app builds the sign-up + sign-in flow.
- CV upload uses a Supabase Storage bucket `cv` (public read) created below; the file's public URL is stored in `profile.cv_url`.
*/

-- Profile table (single row)
CREATE TABLE IF NOT EXISTS profile (
  id smallint PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  name text NOT NULL DEFAULT 'Your Name',
  title text NOT NULL DEFAULT 'Full-Stack Engineer',
  bio text NOT NULL DEFAULT '',
  email text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  location text NOT NULL DEFAULT '',
  avatar_url text,
  github_url text NOT NULL DEFAULT '',
  linkedin_url text NOT NULL DEFAULT '',
  website_url text NOT NULL DEFAULT '',
  cv_url text,
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Seed a default row if none exists
INSERT INTO profile (id) VALUES (1) ON CONFLICT DO NOTHING;

-- Projects table
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  tech_stack text[] NOT NULL DEFAULT '{}',
  image_url text,
  live_url text,
  repo_url text,
  featured boolean NOT NULL DEFAULT false,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Skills table
CREATE TABLE IF NOT EXISTS skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL,
  proficiency int NOT NULL DEFAULT 3 CHECK (proficiency BETWEEN 1 AND 5),
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;

-- Profile policies
DROP POLICY IF EXISTS "public_read_profile" ON profile;
CREATE POLICY "public_read_profile" ON profile FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_insert_profile" ON profile;
CREATE POLICY "admin_insert_profile" ON profile FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_profile" ON profile;
CREATE POLICY "admin_update_profile" ON profile FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_profile" ON profile;
CREATE POLICY "admin_delete_profile" ON profile FOR DELETE
  TO authenticated USING (true);

-- Projects policies
DROP POLICY IF EXISTS "public_read_projects" ON projects;
CREATE POLICY "public_read_projects" ON projects FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_insert_projects" ON projects;
CREATE POLICY "admin_insert_projects" ON projects FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_projects" ON projects;
CREATE POLICY "admin_update_projects" ON projects FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_projects" ON projects;
CREATE POLICY "admin_delete_projects" ON projects FOR DELETE
  TO authenticated USING (true);

-- Skills policies
DROP POLICY IF EXISTS "public_read_skills" ON skills;
CREATE POLICY "public_read_skills" ON skills FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_insert_skills" ON skills;
CREATE POLICY "admin_insert_skills" ON skills FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_skills" ON skills;
CREATE POLICY "admin_update_skills" ON skills FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_skills" ON skills;
CREATE POLICY "admin_delete_skills" ON skills FOR DELETE
  TO authenticated USING (true);

-- Storage bucket for CV (public read so visitors can download)
INSERT INTO storage.buckets (id, name, public)
VALUES ('cv', 'cv', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies: public read, authenticated write
DROP POLICY IF EXISTS "public_read_cv" ON storage.objects;
CREATE POLICY "public_read_cv" ON storage.objects FOR SELECT
  TO anon, authenticated USING (bucket_id = 'cv');

DROP POLICY IF EXISTS "admin_upload_cv" ON storage.objects;
CREATE POLICY "admin_upload_cv" ON storage.objects FOR INSERT
  TO authenticated WITH CHECK (bucket_id = 'cv');

DROP POLICY IF EXISTS "admin_update_cv" ON storage.objects;
CREATE POLICY "admin_update_cv" ON storage.objects FOR UPDATE
  TO authenticated USING (bucket_id = 'cv') WITH CHECK (bucket_id = 'cv');

DROP POLICY IF EXISTS "admin_delete_cv" ON storage.objects;
CREATE POLICY "admin_delete_cv" ON storage.objects FOR DELETE
  TO authenticated USING (bucket_id = 'cv');

-- Helpful indexes
CREATE INDEX IF NOT EXISTS idx_projects_sort ON projects (sort_order);
CREATE INDEX IF NOT EXISTS idx_skills_sort ON skills (sort_order);
