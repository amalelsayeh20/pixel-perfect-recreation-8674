CREATE EXTENSION IF NOT EXISTS vector WITH SCHEMA extensions;

CREATE SEQUENCE public.customer_no_seq START 100001;
CREATE SEQUENCE public.support_ticket_seq START 100001;

-- ---------- profiles ----------
CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  customer_no text NOT NULL UNIQUE DEFAULT ('SUB-' || nextval('public.customer_no_seq')::text),
  full_name text,
  contact_email text,
  phone text,
  account_status text NOT NULL DEFAULT 'Active' CHECK (account_status IN ('Active','Suspended','Closed')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Customers read their own profile" ON public.profiles
  FOR SELECT TO authenticated USING (id = (SELECT auth.uid()));

-- ---------- service lines ----------
CREATE TABLE public.service_lines (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE REFERENCES public.profiles(id) ON DELETE CASCADE,
  data_source text NOT NULL DEFAULT 'demo' CHECK (data_source IN ('demo','network')),
  scenario text,
  region text NOT NULL,
  connection_type text NOT NULL CHECK (connection_type IN ('Fiber','DSL')),
  plan_name text NOT NULL,
  plan_speed_mbps numeric NOT NULL,
  capped_speed_mbps numeric NOT NULL,
  line_status text NOT NULL CHECK (line_status IN ('Connected','Disconnected','Unstable')),
  router_status text NOT NULL CHECK (router_status IN ('Online','Offline','Fault')),
  router_model text NOT NULL,
  session_info text NOT NULL,
  packet_loss_pct numeric,
  latency_ms numeric,
  download_mbps numeric NOT NULL DEFAULT 0,
  upload_mbps numeric NOT NULL DEFAULT 0,
  fault_detail text,
  quota_total_gb numeric NOT NULL,
  quota_remaining_gb numeric NOT NULL,
  speed_capped boolean NOT NULL DEFAULT false,
  quota_renews_on date NOT NULL,
  area_status text NOT NULL DEFAULT 'Normal' CHECK (area_status IN ('Normal','Maintenance','Outage')),
  area_detail text NOT NULL DEFAULT 'No maintenance or outage reported',
  area_eta text,
  measured_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.service_lines TO authenticated;
GRANT ALL ON public.service_lines TO service_role;
ALTER TABLE public.service_lines ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Customers read their own line" ON public.service_lines
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));

-- ---------- conversations ----------
CREATE TABLE public.conversations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX conversations_user_idx ON public.conversations (user_id, updated_at DESC);
GRANT SELECT ON public.conversations TO authenticated;
GRANT ALL ON public.conversations TO service_role;
ALTER TABLE public.conversations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Customers read their own conversations" ON public.conversations
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));

-- ---------- support tickets ----------
CREATE TABLE public.support_tickets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference text NOT NULL UNIQUE DEFAULT ('TKT-' || nextval('public.support_ticket_seq')::text),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  conversation_id uuid REFERENCES public.conversations(id) ON DELETE SET NULL,
  category text NOT NULL CHECK (category IN ('connectivity','speed','hardware','billing','account','other')),
  description text NOT NULL CHECK (char_length(description) BETWEEN 1 AND 2000),
  original_message text,
  ai_summary text,
  evidence jsonb NOT NULL DEFAULT '{}'::jsonb,
  steps_attempted jsonb NOT NULL DEFAULT '[]'::jsonb,
  escalation_reason text NOT NULL,
  priority text NOT NULL CHECK (priority IN ('Low','Medium','High','Critical')),
  status text NOT NULL DEFAULT 'Open' CHECK (status IN ('Open','In Progress','Waiting for Customer','Resolved','Closed')),
  idempotency_key text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, idempotency_key)
);
CREATE INDEX support_tickets_user_idx ON public.support_tickets (user_id, created_at DESC);
GRANT SELECT ON public.support_tickets TO authenticated;
GRANT ALL ON public.support_tickets TO service_role;
ALTER TABLE public.support_tickets ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Customers read their own tickets" ON public.support_tickets
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));

-- ---------- conversation messages ----------
CREATE TABLE public.conversation_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id uuid NOT NULL REFERENCES public.conversations(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  role text NOT NULL CHECK (role IN ('user','assistant','system')),
  content text NOT NULL,
  tool_events jsonb NOT NULL DEFAULT '[]'::jsonb,
  sources jsonb NOT NULL DEFAULT '[]'::jsonb,
  escalation jsonb,
  ticket_draft jsonb,
  ticket_id uuid REFERENCES public.support_tickets(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX conversation_messages_conv_idx ON public.conversation_messages (conversation_id, created_at);
CREATE INDEX conversation_messages_user_idx ON public.conversation_messages (user_id);
GRANT SELECT ON public.conversation_messages TO authenticated;
GRANT ALL ON public.conversation_messages TO service_role;
ALTER TABLE public.conversation_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Customers read their own messages" ON public.conversation_messages
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));

-- ---------- diagnostic records ----------
CREATE TABLE public.diagnostic_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  conversation_id uuid REFERENCES public.conversations(id) ON DELETE SET NULL,
  tool text NOT NULL,
  summary text NOT NULL,
  snapshot jsonb NOT NULL DEFAULT '{}'::jsonb,
  data_source text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX diagnostic_records_user_idx ON public.diagnostic_records (user_id, created_at DESC);
GRANT SELECT ON public.diagnostic_records TO authenticated;
GRANT ALL ON public.diagnostic_records TO service_role;
ALTER TABLE public.diagnostic_records ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Customers read their own diagnostic records" ON public.diagnostic_records
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));

-- ---------- knowledge base (server only) ----------
CREATE TABLE public.knowledge_documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  category text NOT NULL,
  source_label text NOT NULL,
  is_starter boolean NOT NULL DEFAULT false,
  content text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.knowledge_documents TO service_role;
ALTER TABLE public.knowledge_documents ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.knowledge_chunks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  document_id uuid NOT NULL REFERENCES public.knowledge_documents(id) ON DELETE CASCADE,
  chunk_index int NOT NULL,
  content text NOT NULL,
  embedding extensions.vector(3072) NOT NULL,
  UNIQUE (document_id, chunk_index)
);
GRANT ALL ON public.knowledge_chunks TO service_role;
ALTER TABLE public.knowledge_chunks ENABLE ROW LEVEL SECURITY;

CREATE FUNCTION public.match_knowledge_chunks(query_embedding extensions.vector(3072), match_count int DEFAULT 4)
RETURNS TABLE (chunk_id uuid, document_id uuid, title text, source_label text, category text, is_starter boolean, content text, similarity double precision)
LANGUAGE sql STABLE
SET search_path = public, extensions
AS $$
  SELECT c.id, d.id, d.title, d.source_label, d.category, d.is_starter, c.content,
         1 - (c.embedding <=> query_embedding)
  FROM public.knowledge_chunks c
  JOIN public.knowledge_documents d ON d.id = c.document_id
  ORDER BY c.embedding <=> query_embedding
  LIMIT LEAST(GREATEST(match_count, 1), 8)
$$;
REVOKE EXECUTE ON FUNCTION public.match_knowledge_chunks(extensions.vector, int) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.match_knowledge_chunks(extensions.vector, int) TO service_role;

-- ---------- company settings ----------
CREATE TABLE public.company_settings (
  key text PRIMARY KEY,
  value jsonb NOT NULL DEFAULT '{}'::jsonb,
  verified boolean NOT NULL DEFAULT false,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.company_settings TO authenticated;
GRANT ALL ON public.company_settings TO service_role;
ALTER TABLE public.company_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Signed-in customers read verified settings" ON public.company_settings
  FOR SELECT TO authenticated USING (verified);
INSERT INTO public.company_settings (key, value, verified)
VALUES ('support_contact', '{"hotline": null, "whatsapp": null, "email": null, "hours": null}'::jsonb, false);

GRANT USAGE ON SEQUENCE public.customer_no_seq, public.support_ticket_seq TO service_role;

-- ---------- new account: profile + labelled demo line ----------
CREATE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, contact_email)
  VALUES (
    NEW.id,
    NULLIF(COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name'), ''),
    NEW.email
  )
  ON CONFLICT (id) DO NOTHING;

  INSERT INTO public.service_lines (
    user_id, data_source, scenario, region, connection_type, plan_name, plan_speed_mbps, capped_speed_mbps,
    line_status, router_status, router_model, session_info, packet_loss_pct, latency_ms, download_mbps, upload_mbps,
    quota_total_gb, quota_remaining_gb, speed_capped, quota_renews_on
  ) VALUES (
    NEW.id, 'demo', 'healthy', 'Nasr City, Cairo', 'Fiber', 'Home Fiber 100 · 250 GB', 100, 1,
    'Connected', 'Online', 'FiberBox HG-8245', 'Up 6d 4h 12m', 0.2, 14, 96.4, 47.8,
    250, 132, false, (current_date + 15)
  )
  ON CONFLICT (user_id) DO NOTHING;
  RETURN NEW;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM public, anon, authenticated;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();