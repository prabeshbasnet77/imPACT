-- imPACT Initial Database Schema & RLS Policies
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Users / Admin Profiles (linked to auth.users)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT,
  role TEXT NOT NULL DEFAULT 'editor' CHECK (role IN ('admin', 'editor')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Creator Categories
CREATE TABLE IF NOT EXISTS public.creator_categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Creators
CREATE TABLE IF NOT EXISTS public.creators (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  bio TEXT NOT NULL DEFAULT '',
  short_tagline TEXT,
  profile_image_url TEXT,
  cover_image_url TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Creator Category Join Table
CREATE TABLE IF NOT EXISTS public.creator_category_links (
  creator_id UUID NOT NULL REFERENCES public.creators(id) ON DELETE CASCADE,
  category_id UUID NOT NULL REFERENCES public.creator_categories(id) ON DELETE CASCADE,
  PRIMARY KEY (creator_id, category_id)
);

-- 5. Creator Social Links
CREATE TABLE IF NOT EXISTS public.creator_social_links (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  creator_id UUID NOT NULL REFERENCES public.creators(id) ON DELETE CASCADE,
  platform TEXT NOT NULL CHECK (platform IN ('youtube', 'instagram', 'tiktok', 'twitch', 'facebook', 'x', 'discord', 'other')),
  url TEXT NOT NULL,
  label TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Services
CREATE TABLE IF NOT EXISTS public.services (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  short_description TEXT NOT NULL,
  full_description TEXT NOT NULL,
  deliverables JSONB NOT NULL DEFAULT '[]'::jsonb,
  image_url TEXT,
  icon_name TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Brand & General Business Inquiries
CREATE TABLE IF NOT EXISTS public.brand_inquiries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  inquiry_type TEXT NOT NULL DEFAULT 'brand' CHECK (inquiry_type IN ('brand', 'general')),
  company_name TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  industry TEXT,
  campaign_objective TEXT,
  expected_budget TEXT,
  collaboration_requirements TEXT,
  message TEXT,
  preferred_creator_slug TEXT,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'reviewing', 'contacted', 'closed')),
  internal_notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Creator Applications
CREATE TABLE IF NOT EXISTS public.creator_applications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name TEXT NOT NULL,
  creator_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  youtube_url TEXT,
  instagram_url TEXT,
  tiktok_url TEXT,
  content_category TEXT NOT NULL,
  audience_size TEXT NOT NULL,
  introduction TEXT NOT NULL,
  media_kit_url TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'reviewing', 'approved', 'declined')),
  internal_notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. Media Assets
CREATE TABLE IF NOT EXISTS public.media (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  file_name TEXT NOT NULL,
  storage_path TEXT NOT NULL,
  public_url TEXT NOT NULL,
  mime_type TEXT,
  size_bytes BIGINT,
  alt_text TEXT DEFAULT '',
  bucket TEXT NOT NULL DEFAULT 'media',
  uploaded_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. Website Settings (CMS)
CREATE TABLE IF NOT EXISTS public.website_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Updated_at trigger helper
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_users_updated_at BEFORE UPDATE ON public.users FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER set_creators_updated_at BEFORE UPDATE ON public.creators FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER set_services_updated_at BEFORE UPDATE ON public.services FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER set_brand_inquiries_updated_at BEFORE UPDATE ON public.brand_inquiries FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER set_creator_applications_updated_at BEFORE UPDATE ON public.creator_applications FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER set_website_settings_updated_at BEFORE UPDATE ON public.website_settings FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Helper function to check admin/editor role
CREATE OR REPLACE FUNCTION public.is_staff()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.users
    WHERE id = auth.uid() AND role IN ('admin', 'editor')
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Enable RLS on all tables
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.creator_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.creators ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.creator_category_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.creator_social_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.brand_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.creator_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.website_settings ENABLE ROW LEVEL SECURITY;

-- Public Read Policies
CREATE POLICY "Public can read creator categories" ON public.creator_categories FOR SELECT USING (TRUE);
CREATE POLICY "Public can read published creators" ON public.creators FOR SELECT USING (is_published = TRUE OR public.is_staff());
CREATE POLICY "Public can read creator category links" ON public.creator_category_links FOR SELECT USING (TRUE);
CREATE POLICY "Public can read creator social links" ON public.creator_social_links FOR SELECT USING (TRUE);
CREATE POLICY "Public can read published services" ON public.services FOR SELECT USING (is_published = TRUE OR public.is_staff());
CREATE POLICY "Public can read website settings" ON public.website_settings FOR SELECT USING (TRUE);
CREATE POLICY "Public can read media" ON public.media FOR SELECT USING (TRUE);

-- Public Insert Policies (Forms)
CREATE POLICY "Public can submit brand inquiries" ON public.brand_inquiries FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "Public can submit creator applications" ON public.creator_applications FOR INSERT WITH CHECK (TRUE);

-- Staff (Admin/Editor) Full Access Policies
CREATE POLICY "Staff can read users" ON public.users FOR SELECT USING (auth.uid() = id OR public.is_staff());
CREATE POLICY "Staff can manage categories" ON public.creator_categories FOR ALL USING (public.is_staff());
CREATE POLICY "Staff can manage creators" ON public.creators FOR ALL USING (public.is_staff());
CREATE POLICY "Staff can manage category links" ON public.creator_category_links FOR ALL USING (public.is_staff());
CREATE POLICY "Staff can manage social links" ON public.creator_social_links FOR ALL USING (public.is_staff());
CREATE POLICY "Staff can manage services" ON public.services FOR ALL USING (public.is_staff());
CREATE POLICY "Staff can manage brand inquiries" ON public.brand_inquiries FOR ALL USING (public.is_staff());
CREATE POLICY "Staff can manage creator applications" ON public.creator_applications FOR ALL USING (public.is_staff());
CREATE POLICY "Staff can manage media" ON public.media FOR ALL USING (public.is_staff());
CREATE POLICY "Staff can manage website settings" ON public.website_settings FOR ALL USING (public.is_staff());

-- Storage Buckets
INSERT INTO storage.buckets (id, name, public) VALUES ('creators', 'creators', TRUE) ON CONFLICT (id) DO NOTHING;
INSERT INTO storage.buckets (id, name, public) VALUES ('media', 'media', TRUE) ON CONFLICT (id) DO NOTHING;
INSERT INTO storage.buckets (id, name, public) VALUES ('applications', 'applications', FALSE) ON CONFLICT (id) DO NOTHING;

-- Storage Policies
CREATE POLICY "Public read creators bucket" ON storage.objects FOR SELECT USING (bucket_id = 'creators');
CREATE POLICY "Staff write creators bucket" ON storage.objects FOR ALL USING (bucket_id = 'creators' AND public.is_staff());

CREATE POLICY "Public read media bucket" ON storage.objects FOR SELECT USING (bucket_id = 'media');
CREATE POLICY "Staff write media bucket" ON storage.objects FOR ALL USING (bucket_id = 'media' AND public.is_staff());

CREATE POLICY "Public upload applications bucket" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'applications');
CREATE POLICY "Staff read applications bucket" ON storage.objects FOR SELECT USING (bucket_id = 'applications' AND public.is_staff());
