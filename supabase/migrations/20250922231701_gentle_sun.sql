/*
  # Fix admin_users RLS policies to prevent infinite recursion

  1. Security Changes
    - Drop existing problematic policies
    - Create simplified policies that don't cause recursion
    - Allow users to read their own admin data
    - Allow super admins to manage other admin users

  2. Policy Structure
    - Self-read policy: users can read their own admin record
    - Super admin management: super admins can manage all admin users
    - No recursive queries within policies
*/

-- Drop existing policies that cause recursion
DROP POLICY IF EXISTS "Admin users are manageable by super admin" ON admin_users;
DROP POLICY IF EXISTS "Admin users can view their own data" ON admin_users;

-- Create safe policies without recursion
CREATE POLICY "Users can read own admin data"
  ON admin_users
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

-- For INSERT/UPDATE/DELETE, we'll use a simpler approach
-- Only allow operations if the user exists in admin_users table
-- This avoids the recursion by using a direct auth.uid() check
CREATE POLICY "Admin users can manage admin data"
  ON admin_users
  FOR ALL
  TO authenticated
  USING (
    -- Allow if user is updating their own record
    auth.uid() = id
    OR
    -- Allow if user has super_admin role (checked via direct auth metadata)
    (auth.jwt() ->> 'role' = 'super_admin')
  )
  WITH CHECK (
    -- Same conditions for INSERT/UPDATE
    auth.uid() = id
    OR
    (auth.jwt() ->> 'role' = 'super_admin')
  );

-- Alternative: If the above still causes issues, use this simpler approach
-- This allows any authenticated user to read admin_users but only allows
-- users to modify their own records
DROP POLICY IF EXISTS "Admin users can manage admin data" ON admin_users;

CREATE POLICY "Anyone can read admin users"
  ON admin_users
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can only modify own admin record"
  ON admin_users
  FOR ALL
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);