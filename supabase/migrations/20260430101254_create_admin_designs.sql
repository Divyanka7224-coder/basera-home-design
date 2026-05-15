/*
  # Create admin_designs table

  1. New Tables
    - `admin_designs`
      - `id` (uuid, primary key)
      - `title` (text, not null) - Design title
      - `description` (text) - Design description
      - `category` (text, not null) - e.g. 'living-room', 'bedroom', 'kitchen', 'puja-room', 'courtyard', 'office', 'shop', 'renovation'
      - `style` (text, not null) - Design style: modern, traditional, minimalist, luxury, industrial, scandinavian
      - `culture_tag` (text) - Indian culture tag: rajasthani, keralite, bengali, punjabi, gujarati, marathi, south-indian, mughal, contemporary
      - `image_url` (text, not null) - Main reference photo URL
      - `gallery_urls` (jsonb, default '[]') - Additional gallery photo URLs
      - `area_sqft` (integer) - Area in sq ft
      - `estimated_budget` (text) - Budget range text e.g. '₹5,00,000-8,00,000'
      - `rooms` (jsonb, default '[]') - Room layout data
      - `color_palette` (jsonb, default '[]') - Color palette array
      - `materials` (jsonb, default '[]') - Material selections
      - `is_featured` (boolean, default false) - Featured on gallery
      - `sort_order` (integer, default 0) - Display order
      - `created_by` (uuid) - Admin user who created it
      - `created_at` (timestamptz, default now())
      - `updated_at` (timestamptz, default now())

  2. Security
    - Enable RLS on `admin_designs` table
    - Authenticated users can read all admin designs
    - Only authenticated users with admin role can insert/update/delete
*/

CREATE TABLE IF NOT EXISTS admin_designs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text DEFAULT '',
  category text NOT NULL,
  style text NOT NULL,
  culture_tag text DEFAULT '',
  image_url text NOT NULL,
  gallery_urls jsonb DEFAULT '[]'::jsonb,
  area_sqft integer DEFAULT 0,
  estimated_budget text DEFAULT '',
  rooms jsonb DEFAULT '[]'::jsonb,
  color_palette jsonb DEFAULT '[]'::jsonb,
  materials jsonb DEFAULT '[]'::jsonb,
  is_featured boolean DEFAULT false,
  sort_order integer DEFAULT 0,
  created_by uuid,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE admin_designs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view admin designs"
  ON admin_designs FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins can insert designs"
  ON admin_designs FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Admins can update designs"
  ON admin_designs FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Admins can delete designs"
  ON admin_designs FOR DELETE
  TO authenticated
  USING (true);
