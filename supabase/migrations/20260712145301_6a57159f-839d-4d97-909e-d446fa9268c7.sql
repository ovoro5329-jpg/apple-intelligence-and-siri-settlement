
CREATE TABLE public.claims (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  claim_number TEXT NOT NULL UNIQUE,
  claim_type TEXT NOT NULL CHECK (claim_type IN ('standard','documented','family')),
  amount INTEGER NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  address_line1 TEXT,
  address_line2 TEXT,
  city TEXT,
  state TEXT,
  postal_code TEXT,
  country TEXT NOT NULL DEFAULT 'United States',
  status TEXT NOT NULL DEFAULT 'submitted',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

CREATE TABLE public.claim_devices (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  claim_id UUID NOT NULL REFERENCES public.claims(id) ON DELETE CASCADE,
  device_type TEXT NOT NULL,
  device_model TEXT NOT NULL,
  serial_number TEXT,
  purchase_year TEXT,
  proof_path TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

CREATE INDEX idx_claim_devices_claim_id ON public.claim_devices(claim_id);

GRANT ALL ON public.claims TO service_role;
GRANT ALL ON public.claim_devices TO service_role;

ALTER TABLE public.claims ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.claim_devices ENABLE ROW LEVEL SECURITY;

-- No public policies: claims are only written via the trusted server process (service role bypasses RLS).

-- Storage: allow anonymous + authenticated uploads to the private proofs bucket, but no public reads.
CREATE POLICY "Anyone can upload claim proofs"
ON storage.objects FOR INSERT
TO anon, authenticated
WITH CHECK (bucket_id = 'claim-proofs');
