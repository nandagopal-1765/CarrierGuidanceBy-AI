/*
# Make student profiles private per user (add auth)

1. Modified Tables
- `students`:
  - Added `user_id` (uuid, not null, defaults to the authenticated user, references auth.users,
    cascades on delete). Each student profile now belongs to the signed-in account that created it.

2. Security
- Dropped the previous shared "anon" policies (select/insert/delete) that made all profiles public.
- Added owner-scoped policies for `authenticated` users only: each account can select, insert,
  update, and delete only rows where `auth.uid() = user_id`. Anonymous visitors have no access.
- Revoked table privileges from `anon` and granted SELECT, INSERT, UPDATE, DELETE to
  `authenticated` only.

3. Notes
- The `user_id` default of `auth.uid()` lets the frontend insert profiles without explicitly
  passing the owner; the database fills it from the signed-in session.
- The table was empty before this change, so no existing data was affected.
*/

ALTER TABLE students
  ADD COLUMN IF NOT EXISTS user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE;

DROP POLICY IF EXISTS "anon_select_students" ON students;
DROP POLICY IF EXISTS "anon_insert_students" ON students;
DROP POLICY IF EXISTS "anon_delete_students" ON students;

REVOKE ALL ON students FROM anon;

GRANT SELECT, INSERT, UPDATE, DELETE ON students TO authenticated;

DROP POLICY IF EXISTS "select_own_students" ON students;
CREATE POLICY "select_own_students" ON students FOR SELECT
TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_students" ON students;
CREATE POLICY "insert_own_students" ON students FOR INSERT
TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_students" ON students;
CREATE POLICY "update_own_students" ON students FOR UPDATE
TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_students" ON students;
CREATE POLICY "delete_own_students" ON students FOR DELETE
TO authenticated USING (auth.uid() = user_id);
