export type UserRole = "admin" | "editor";

export interface CreatorCategory {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  sort_order: number;
}

export type SocialPlatform =
  | "youtube"
  | "instagram"
  | "tiktok"
  | "twitch"
  | "facebook"
  | "x"
  | "discord"
  | "other";

export interface CreatorSocialLink {
  id: string;
  creator_id: string;
  platform: SocialPlatform;
  url: string;
  label: string | null;
  sort_order: number;
}

export interface Creator {
  id: string;
  name: string;
  slug: string;
  bio: string;
  short_tagline: string | null;
  profile_image_url: string | null;
  cover_image_url: string | null;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
  categories?: CreatorCategory[];
  social_links?: CreatorSocialLink[];
}

export interface Service {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  full_description: string;
  deliverables: string[];
  image_url: string | null;
  icon_name: string | null;
  sort_order: number;
  is_published: boolean;
}

export interface BrandInquiry {
  id: string;
  inquiry_type: "brand" | "general";
  company_name: string;
  contact_name: string;
  email: string;
  phone: string;
  industry: string | null;
  campaign_objective: string | null;
  expected_budget: string | null;
  collaboration_requirements: string | null;
  message: string | null;
  preferred_creator_slug: string | null;
  status: "new" | "reviewing" | "contacted" | "closed";
  internal_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface CreatorApplication {
  id: string;
  full_name: string;
  creator_name: string;
  email: string;
  phone: string;
  youtube_url: string | null;
  instagram_url: string | null;
  tiktok_url: string | null;
  content_category: string;
  audience_size: string;
  introduction: string;
  media_kit_url: string | null;
  status: "pending" | "reviewing" | "approved" | "declined";
  internal_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface MediaAsset {
  id: string;
  file_name: string;
  storage_path: string;
  public_url: string;
  mime_type: string | null;
  size_bytes: number | null;
  alt_text: string | null;
  bucket: string;
  created_at: string;
}

export interface WebsiteSettingsMap {
  hero: {
    statement: string;
    headline: string;
    subheading: string;
  };
  about: {
    story: string;
    vision: string;
    mission: string;
  };
  contact: {
    email: string;
    phones: string[];
    location: string;
  };
  socials: {
    instagram?: string;
    youtube?: string;
    tiktok?: string;
    facebook?: string;
  };
}
