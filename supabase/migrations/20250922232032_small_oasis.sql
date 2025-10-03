/*
  # Create Storage Buckets

  1. Storage Buckets
    - Create `products` bucket for product images
    - Create `hero` bucket for hero/banner images
    - Set both as public buckets
  
  2. Security
    - Enable public access for image viewing
    - Allow authenticated users to upload images
    - Allow admin users to manage all images
*/

-- Create products bucket
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'products',
  'products',
  true,
  52428800, -- 50MB limit
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif']
) ON CONFLICT (id) DO NOTHING;

-- Create hero bucket
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'hero',
  'hero',
  true,
  52428800, -- 50MB limit
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif']
) ON CONFLICT (id) DO NOTHING;

-- Create storage policies for products bucket
CREATE POLICY "Public can view product images"
  ON storage.objects
  FOR SELECT
  TO public
  USING (bucket_id = 'products');

CREATE POLICY "Authenticated users can upload product images"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'products');

CREATE POLICY "Admin users can manage product images"
  ON storage.objects
  FOR ALL
  TO authenticated
  USING (
    bucket_id = 'products' AND
    EXISTS (
      SELECT 1 FROM admin_users 
      WHERE admin_users.id = auth.uid() 
      AND admin_users.is_active = true
    )
  );

-- Create storage policies for hero bucket
CREATE POLICY "Public can view hero images"
  ON storage.objects
  FOR SELECT
  TO public
  USING (bucket_id = 'hero');

CREATE POLICY "Authenticated users can upload hero images"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'hero');

CREATE POLICY "Admin users can manage hero images"
  ON storage.objects
  FOR ALL
  TO authenticated
  USING (
    bucket_id = 'hero' AND
    EXISTS (
      SELECT 1 FROM admin_users 
      WHERE admin_users.id = auth.uid() 
      AND admin_users.is_active = true
    )
  );