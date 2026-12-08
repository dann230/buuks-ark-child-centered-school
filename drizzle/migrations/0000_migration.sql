CREATE TABLE public.enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kind text NOT NULL CHECK (kind IN ('admission','contact')),
  parent_name text NOT NULL,
  email text NOT NULL,
  phone text,
  child_name text,
  child_age text,
  class_applying text,
  subject text,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.enquiries TO anon, authenticated;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit an enquiry" ON public.enquiries FOR INSERT TO anon, authenticated WITH CHECK (
  length(parent_name) BETWEEN 1 AND 120 AND length(email) BETWEEN 3 AND 255
  AND coalesce(length(message),0) <= 2000);