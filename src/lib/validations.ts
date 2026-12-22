import { z } from "zod";

export const brandInquirySchema = z.object({
  inquiry_type: z.enum(["brand", "general"]).default("brand"),
  company_name: z.string().trim().min(2, "Company or organization name is required"),
  contact_name: z.string().trim().min(2, "Contact person's name is required"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z.string().trim().min(7, "Please enter a valid phone number"),
  industry: z.string().trim().optional().default(""),
  campaign_objective: z.string().trim().optional().default(""),
  expected_budget: z.string().trim().optional().default(""),
  collaboration_requirements: z.string().trim().optional().default(""),
  message: z.string().trim().optional().default(""),
  preferred_creator_slug: z.string().trim().optional().default(""),
  website_hp: z.string().max(0).optional().default(""), // Honeypot
});

export type BrandInquiryInput = z.infer<typeof brandInquirySchema>;
export type BrandInquiryFormValues = z.input<typeof brandInquirySchema>;

export const creatorApplicationSchema = z.object({
  full_name: z.string().trim().min(2, "Full name is required"),
  creator_name: z.string().trim().min(2, "Creator/channel name is required"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z.string().trim().min(7, "Please enter a valid phone number"),
  youtube_url: z.string().trim().url("Enter a valid YouTube URL").or(z.literal("")).optional().default(""),
  instagram_url: z.string().trim().url("Enter a valid Instagram URL").or(z.literal("")).optional().default(""),
  tiktok_url: z.string().trim().url("Enter a valid TikTok URL").or(z.literal("")).optional().default(""),
  content_category: z.string().trim().min(2, "Please select a content category"),
  audience_size: z.string().trim().min(1, "Please provide your current audience size"),
  introduction: z.string().trim().min(20, "Please share a short introduction (at least 20 characters)"),
  media_kit_url: z.string().trim().optional().default(""),
  website_hp: z.string().max(0).optional().default(""), // Honeypot
});

export type CreatorApplicationInput = z.infer<typeof creatorApplicationSchema>;
export type CreatorApplicationFormValues = z.input<typeof creatorApplicationSchema>;
