CREATE TABLE public.booking_requests (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  vehicle TEXT NOT NULL,
  service TEXT NOT NULL,
  preferred_date DATE,
  notes TEXT,
  submitter_ip TEXT,
  user_agent TEXT,
  email_sent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT INSERT ON public.booking_requests TO anon;
GRANT INSERT ON public.booking_requests TO authenticated;
GRANT ALL ON public.booking_requests TO service_role;

ALTER TABLE public.booking_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a booking request"
  ON public.booking_requests
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    length(name) BETWEEN 1 AND 100
    AND length(phone) BETWEEN 7 AND 30
    AND length(email) BETWEEN 3 AND 255
    AND length(vehicle) BETWEEN 1 AND 200
    AND length(service) BETWEEN 1 AND 100
    AND (notes IS NULL OR length(notes) <= 2000)
  );

CREATE INDEX booking_requests_created_at_idx
  ON public.booking_requests (created_at DESC);