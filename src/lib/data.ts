import { createClient } from "@/lib/supabase/server";
import type {
  Creator,
  CreatorCategory,
  Service,
  WebsiteSettingsMap,
} from "@/types/database";

export const DEFAULT_SETTINGS: WebsiteSettingsMap = {
  hero: {
    statement: "Partnership Alliance for Creators & Talent.",
    headline: "Where Creators Meet Opportunities.",
    subheading:
      "Building creators. Connecting brands. Bringing entertainment to communities.",
  },
  about: {
    story:
      "imPACT — Partnership Alliance for Creators & Talent — was built in Nepal to connect digital creators, forward-thinking brands, and engaged communities into one sustainable ecosystem.",
    vision: "A connected, sustainable creator community in Nepal.",
    mission:
      "Practical management, production support and authentic brand links.",
  },
  contact: {
    email: "contactimpactnepal@gmail.com",
    phones: ["9768747788", "9749849144"],
    location: "Nepal",
  },
  socials: {
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
    tiktok: "https://tiktok.com",
    facebook: "https://facebook.com",
  },
};

export const FALLBACK_CATEGORIES: CreatorCategory[] = [
  { id: "cat-1", name: "Gaming", slug: "gaming", description: "Competitive gaming, streams, and gaming entertainment.", sort_order: 1 },
  { id: "cat-2", name: "IRL", slug: "irl", description: "In-real-life vlogs, street content, and community stories.", sort_order: 2 },
  { id: "cat-3", name: "Entertainment", slug: "entertainment", description: "High-energy variety shows, collabs, and digital entertainment.", sort_order: 3 },
  { id: "cat-4", name: "Humour", slug: "humour", description: "Comedy sketches, commentary, and relatable humour.", sort_order: 4 },
  { id: "cat-5", name: "Just Chatting", slug: "just-chatting", description: "Interactive livestreams, conversations, and community hangouts.", sort_order: 5 },
];

export const FALLBACK_CREATORS: Creator[] = [
  {
    id: "cr-1",
    name: "MR JUNIOR",
    slug: "mr-junior",
    bio: "Nepali gaming creator and entertainer bringing high-energy gameplay, community streams, and engaging collaborations.",
    short_tagline: "Gaming & Entertainment",
    profile_image_url: null,
    cover_image_url: null,
    is_featured: true,
    is_published: true,
    sort_order: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    categories: [FALLBACK_CATEGORIES[0], FALLBACK_CATEGORIES[2]],
    social_links: [],
  },
  {
    id: "cr-2",
    name: "KEEMA",
    slug: "keema",
    bio: "Interactive livestreamer and humour creator known for candid Just Chatting sessions and sharp comedic timing.",
    short_tagline: "Just Chatting & Humour",
    profile_image_url: null,
    cover_image_url: null,
    is_featured: true,
    is_published: true,
    sort_order: 2,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    categories: [FALLBACK_CATEGORIES[4], FALLBACK_CATEGORIES[3]],
    social_links: [],
  },
  {
    id: "cr-3",
    name: "JHAPALISH",
    slug: "jhapalish",
    bio: "IRL and entertainment creator capturing authentic local stories, challenges, and community-driven experiences.",
    short_tagline: "IRL & Entertainment",
    profile_image_url: null,
    cover_image_url: null,
    is_featured: true,
    is_published: true,
    sort_order: 3,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    categories: [FALLBACK_CATEGORIES[1], FALLBACK_CATEGORIES[2]],
    social_links: [],
  },
  {
    id: "cr-4",
    name: "ACETV69",
    slug: "acetv69",
    bio: "Comedy and entertainment creator delivering relatable sketches, reaction formats, and collaborative digital content.",
    short_tagline: "Humour & Entertainment",
    profile_image_url: null,
    cover_image_url: null,
    is_featured: true,
    is_published: true,
    sort_order: 4,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    categories: [FALLBACK_CATEGORIES[3], FALLBACK_CATEGORIES[2]],
    social_links: [],
  },
  {
    id: "cr-5",
    name: "YOSHIGG",
    slug: "yoshigg",
    bio: "Dedicated gaming creator focused on competitive titles, livestreams, and building an active gaming community.",
    short_tagline: "Gaming",
    profile_image_url: null,
    cover_image_url: null,
    is_featured: true,
    is_published: true,
    sort_order: 5,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    categories: [FALLBACK_CATEGORIES[0]],
    social_links: [],
  },
];

export const FALLBACK_SERVICES: Service[] = [
  {
    id: "srv-1",
    title: "Creator Management",
    slug: "creator-management",
    short_description: "Professional management, coordination, planning and deal support.",
    full_description:
      "We partner closely with creators to structure their careers, manage inbound brand communications, negotiate fair commercial terms, and plan sustainable growth.",
    deliverables: [
      "Dedicated talent coordination",
      "Brand deal negotiation & contracting",
      "Schedule & deliverable management",
      "Long-term career & growth planning",
    ],
    image_url: null,
    icon_name: "Users",
    sort_order: 1,
    is_published: true,
  },
  {
    id: "srv-2",
    title: "Brand Partnerships",
    slug: "brand-partnerships",
    short_description: "Campaign planning, creator matching and partnership development.",
    full_description:
      "We connect brands with the right voices across Nepal's creator ecosystem—designing integrated campaigns that feel native to the creator and credible to their audience.",
    deliverables: [
      "Strategic creator-brand matching",
      "Sponsored integrations & dedicated videos",
      "Brand ambassador programs",
      "Campaign reporting & coordination",
    ],
    image_url: null,
    icon_name: "Handshake",
    sort_order: 2,
    is_published: true,
  },
  {
    id: "srv-3",
    title: "Content & Production",
    slug: "content-production",
    short_description: "Creative concepts, content planning and production support.",
    full_description:
      "From concept development to shoot coordination and post-production support, we help creators and brands execute polished, engaging digital formats.",
    deliverables: [
      "Creative ideation & format design",
      "Pre-production & shoot coordination",
      "Short-form & long-form content support",
      "Livestream production assistance",
    ],
    image_url: null,
    icon_name: "Clapperboard",
    sort_order: 3,
    is_published: true,
  },
  {
    id: "srv-4",
    title: "Events & Entertainment",
    slug: "events-entertainment",
    short_description: "Creator collaborations, entertainment projects and community initiatives.",
    full_description:
      "We bring creators and audiences together through collaborative entertainment formats, live community events, and special digital activations.",
    deliverables: [
      "Multi-creator collaborative series",
      "Live & community event activations",
      "Gaming & entertainment showcases",
      "Audience engagement initiatives",
    ],
    image_url: null,
    icon_name: "Sparkles",
    sort_order: 4,
    is_published: true,
  },
];

export async function getWebsiteSettings(): Promise<WebsiteSettingsMap> {
  const supabase = await createClient();
  if (!supabase) return DEFAULT_SETTINGS;

  const { data, error } = await supabase.from("website_settings").select("key, value");
  if (error || !data || data.length === 0) return DEFAULT_SETTINGS;

  const map: WebsiteSettingsMap = { ...DEFAULT_SETTINGS };
  for (const row of data) {
    if (row.key === "hero") map.hero = { ...DEFAULT_SETTINGS.hero, ...(row.value as object) };
    if (row.key === "about") map.about = { ...DEFAULT_SETTINGS.about, ...(row.value as object) };
    if (row.key === "contact") map.contact = { ...DEFAULT_SETTINGS.contact, ...(row.value as object) };
    if (row.key === "socials") map.socials = { ...DEFAULT_SETTINGS.socials, ...(row.value as object) };
  }
  return map;
}

export async function getCategories(): Promise<CreatorCategory[]> {
  const supabase = await createClient();
  if (!supabase) return FALLBACK_CATEGORIES;

  const { data, error } = await supabase
    .from("creator_categories")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) return FALLBACK_CATEGORIES;
  return data;
}

export async function getCreators(options?: { featuredOnly?: boolean }): Promise<Creator[]> {
  const supabase = await createClient();
  if (!supabase) {
    return options?.featuredOnly
      ? FALLBACK_CREATORS.filter((c) => c.is_featured)
      : FALLBACK_CREATORS;
  }

  let query = supabase
    .from("creators")
    .select(`
      *,
      creator_category_links (
        creator_categories (*)
      ),
      creator_social_links (*)
    `)
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (options?.featuredOnly) {
    query = query.eq("is_featured", true);
  }

  const { data, error } = await query;
  if (error || !data || data.length === 0) {
    return options?.featuredOnly
      ? FALLBACK_CREATORS.filter((c) => c.is_featured)
      : FALLBACK_CREATORS;
  }

  return data.map((row) => {
    const links = (row.creator_category_links as Array<{ creator_categories: CreatorCategory }> | null) ?? [];
    const socialLinks = (row.creator_social_links as Creator["social_links"]) ?? [];
    return {
      ...row,
      categories: links.map((l) => l.creator_categories).filter(Boolean),
      social_links: socialLinks.sort((a, b) => a.sort_order - b.sort_order),
    } as Creator;
  });
}

export async function getCreatorBySlug(slug: string): Promise<Creator | null> {
  const supabase = await createClient();
  if (!supabase) {
    return FALLBACK_CREATORS.find((c) => c.slug === slug) ?? null;
  }

  const { data, error } = await supabase
    .from("creators")
    .select(`
      *,
      creator_category_links (
        creator_categories (*)
      ),
      creator_social_links (*)
    `)
    .eq("slug", slug)
    .eq("is_published", true)
    .single();

  if (error || !data) {
    return FALLBACK_CREATORS.find((c) => c.slug === slug) ?? null;
  }

  const links = (data.creator_category_links as Array<{ creator_categories: CreatorCategory }> | null) ?? [];
  const socialLinks = (data.creator_social_links as Creator["social_links"]) ?? [];

  return {
    ...data,
    categories: links.map((l) => l.creator_categories).filter(Boolean),
    social_links: socialLinks.sort((a, b) => a.sort_order - b.sort_order),
  } as Creator;
}

export async function getServices(): Promise<Service[]> {
  const supabase = await createClient();
  if (!supabase) return FALLBACK_SERVICES;

  const { data, error } = await supabase
    .from("services")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) return FALLBACK_SERVICES;
  return data.map((s) => ({
    ...s,
    deliverables: Array.isArray(s.deliverables) ? s.deliverables : [],
  }));
}
