/*
# Create property_inquiries table

1. New Tables
- `property_inquiries`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) — visitor's full name
  - `email` (text, not null) — visitor's email address
  - `phone` (text, nullable) — visitor's phone number
  - `message` (text, not null) — inquiry message
  - `property_interest` (text, nullable) — the listing or area the visitor is interested in
  - `created_at` (timestamp, defaults to now)

2. Security
- Enable RLS on `property_inquiries`.
- Grant INSERT to `anon` and `authenticated` only — the public site form writes new inquiries, but visitors must never be able to read other people's inquiries.
- INSERT policy for anon + authenticated allowing form submissions.
- No SELECT/UPDATE/DELETE grants: inquiries are private and only viewable by the brand via privileged access.
*/

CREATE TABLE IF NOT EXISTS property_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  message text NOT NULL,
  property_interest text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE property_inquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON property_inquiries TO anon, authenticated;

DROP POLICY IF EXISTS "anyone_can_submit_inquiry" ON property_inquiries;
CREATE POLICY "anyone_can_submit_inquiry"
ON property_inquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);