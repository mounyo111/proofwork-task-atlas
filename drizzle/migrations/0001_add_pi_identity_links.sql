CREATE TABLE public.pi_identities (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  pi_uid text NOT NULL UNIQUE,
  pi_username text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT pi_identities_uid_format CHECK (char_length(pi_uid) BETWEEN 1 AND 128 AND pi_uid = btrim(pi_uid)),
  CONSTRAINT pi_identities_username_format CHECK (char_length(pi_username) BETWEEN 1 AND 64 AND pi_username = btrim(pi_username))
);

GRANT SELECT ON public.pi_identities TO authenticated;
GRANT ALL ON public.pi_identities TO service_role;

ALTER TABLE public.pi_identities ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read their own Pi identity"
ON public.pi_identities FOR SELECT TO authenticated
USING (user_id = (select auth.uid()));

COMMENT ON TABLE public.pi_identities IS 'Verified Pi Testnet identity links. Writes are restricted to trusted backend code after Pi /me access-token verification.';
COMMENT ON COLUMN public.pi_identities.pi_uid IS 'Static app-specific Pi UID returned by the verified Pi Platform /me endpoint; never trust the client SDK UID.';
COMMENT ON COLUMN public.pi_identities.pi_username IS 'Verified Pi display username; never used for account matching or authorization.';