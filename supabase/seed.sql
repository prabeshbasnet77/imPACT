-- imPACT Initial Seed Data

-- Categories
INSERT INTO public.creator_categories (name, slug, description, sort_order) VALUES
  ('Gaming', 'gaming', 'Competitive gaming, streams, and gaming entertainment.', 1),
  ('IRL', 'irl', 'In-real-life vlogs, street content, and community stories.', 2),
  ('Entertainment', 'entertainment', 'High-energy variety shows, collabs, and digital entertainment.', 3),
  ('Humour', 'humour', 'Comedy sketches, commentary, and relatable humour.', 4),
  ('Just Chatting', 'just-chatting', 'Interactive livestreams, conversations, and community hangouts.', 5)
ON CONFLICT (slug) DO NOTHING;

-- Creators (5 featured creators)
INSERT INTO public.creators (name, slug, bio, short_tagline, is_featured, is_published, sort_order) VALUES
  ('JHAPALISH', 'jhapalish', 'IRL and entertainment creator capturing authentic local stories, challenges, and community-driven experiences.', 'IRL & Entertainment', TRUE, TRUE, 1),
  ('MR JUNIOR', 'mr-junior', 'Nepali gaming creator and entertainer bringing high-energy gameplay, community streams, and engaging collaborations.', 'Gaming & Entertainment', TRUE, TRUE, 2),
  ('KEEMA', 'keema', 'Interactive livestreamer and humour creator known for candid Just Chatting sessions and sharp comedic timing.', 'Just Chatting & Humour', TRUE, TRUE, 3),
  ('ACETV69', 'acetv69', 'Comedy and entertainment creator delivering relatable sketches, reaction formats, and collaborative digital content.', 'Humour & Entertainment', TRUE, TRUE, 4),
  ('YOSHIGG', 'yoshigg', 'Dedicated gaming creator focused on competitive titles, livestreams, and building an active gaming community.', 'Gaming', TRUE, TRUE, 5)
ON CONFLICT (slug) DO NOTHING;

-- Link Creators to Categories
INSERT INTO public.creator_category_links (creator_id, category_id)
SELECT c.id, cat.id FROM public.creators c, public.creator_categories cat
WHERE (c.slug = 'mr-junior' AND cat.slug IN ('gaming', 'entertainment'))
   OR (c.slug = 'keema' AND cat.slug IN ('just-chatting', 'humour'))
   OR (c.slug = 'jhapalish' AND cat.slug IN ('irl', 'entertainment'))
   OR (c.slug = 'acetv69' AND cat.slug IN ('humour', 'entertainment'))
   OR (c.slug = 'yoshigg' AND cat.slug IN ('gaming'))
ON CONFLICT DO NOTHING;

-- Services
INSERT INTO public.services (title, slug, short_description, full_description, deliverables, icon_name, sort_order) VALUES
  (
    'Creator Management',
    'creator-management',
    'Professional management, coordination, planning and deal support.',
    'We partner closely with creators to structure their careers, manage inbound brand communications, negotiate fair commercial terms, and plan sustainable growth.',
    '["Dedicated talent coordination", "Brand deal negotiation & contracting", "Schedule & deliverable management", "Long-term career & growth planning"]'::jsonb,
    'Users',
    1
  ),
  (
    'Brand Partnerships',
    'brand-partnerships',
    'Campaign planning, creator matching and partnership development.',
    'We connect brands with the right voices across Nepal''s creator ecosystem—designing integrated campaigns that feel native to the creator and credible to their audience.',
    '["Strategic creator-brand matching", "Sponsored integrations & dedicated videos", "Brand ambassador programs", "Campaign reporting & coordination"]'::jsonb,
    'Handshake',
    2
  ),
  (
    'Content & Production',
    'content-production',
    'Creative concepts, content planning and production support.',
    'From concept development to shoot coordination and post-production support, we help creators and brands execute polished, engaging digital formats.',
    '["Creative ideation & format design", "Pre-production & shoot coordination", "Short-form & long-form content support", "Livestream production assistance"]'::jsonb,
    'Clapperboard',
    3
  ),
  (
    'Events & Entertainment',
    'events-entertainment',
    'Creator collaborations, entertainment projects and community initiatives.',
    'We bring creators and audiences together through collaborative entertainment formats, live community events, and special digital activations.',
    '["Multi-creator collaborative series", "Live & community event activations", "Gaming & entertainment showcases", "Audience engagement initiatives"]'::jsonb,
    'Sparkles',
    4
  )
ON CONFLICT (slug) DO NOTHING;

-- Default Website Settings
INSERT INTO public.website_settings (key, value) VALUES
  ('hero', '{"statement": "Partnership Alliance for Creators & Talent.", "headline": "Where Creators Meet Opportunities.", "subheading": "Building creators. Connecting brands. Bringing entertainment to communities."}'::jsonb),
  ('about', '{"story": "imPACT — Partnership Alliance for Creators & Talent — was established in Nepal to bridge the gap between emerging digital talent, forward-thinking brands, and engaged online communities.", "vision": "A connected, sustainable creator community in Nepal.", "mission": "Practical management, production support and authentic brand links."}'::jsonb),
  ('contact', '{"email": "contactimpactnepal@gmail.com", "phones": ["9768747788", "9749849144"], "location": "Nepal"}'::jsonb),
  ('socials', '{"instagram": "https://instagram.com", "youtube": "https://youtube.com", "tiktok": "https://tiktok.com", "facebook": "https://facebook.com"}'::jsonb)
ON CONFLICT (key) DO NOTHING;
