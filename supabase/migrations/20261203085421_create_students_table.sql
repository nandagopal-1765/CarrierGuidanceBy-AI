/*
# Create students table for career guidance app (single-tenant, no auth)

1. New Tables
- `students`: saves each student profile and their six skill scores (0-100).
  - `id` (uuid, primary key)
  - `name` (text, not null)
  - `department` (text, not null)
  - `year` (integer, not null, 1-5)
  - `java_skill`, `python_skill`, `dsa_skill`, `mathematics_skill`,
    `networking_skill`, `problem_solving_skill` (integer, not null, 0-100)
  - `created_at` (timestamp, defaults to now)

2. Security
- Enable RLS on `students`.
- Grant SELECT, INSERT, DELETE to `anon` + `authenticated` (no sign-in screen;
  data is intentionally shared for this single-tenant demo app).
- Policies allow anon + authenticated to select, insert, and delete rows.
*/

CREATE TABLE IF NOT EXISTS students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  department text NOT NULL,
  year integer NOT NULL CHECK (year BETWEEN 1 AND 5),
  java_skill integer NOT NULL CHECK (java_skill BETWEEN 0 AND 100),
  python_skill integer NOT NULL CHECK (python_skill BETWEEN 0 AND 100),
  dsa_skill integer NOT NULL CHECK (dsa_skill BETWEEN 0 AND 100),
  mathematics_skill integer NOT NULL CHECK (mathematics_skill BETWEEN 0 AND 100),
  networking_skill integer NOT NULL CHECK (networking_skill BETWEEN 0 AND 100),
  problem_solving_skill integer NOT NULL CHECK (problem_solving_skill BETWEEN 0 AND 100),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE students ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, DELETE ON students TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_students" ON students;
CREATE POLICY "anon_select_students" ON students FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_students" ON students;
CREATE POLICY "anon_insert_students" ON students FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_students" ON students;
CREATE POLICY "anon_delete_students" ON students FOR DELETE
TO anon, authenticated USING (true);
