import {
  Youtube,
  Instagram,
  Twitch,
  Facebook,
  Twitter,
  MessageSquare,
  Globe,
  Clapperboard,
} from "lucide-react";
import type { SocialPlatform } from "@/types/database";

export function SocialIcon({
  platform,
  className = "h-4 w-4",
}: {
  platform: SocialPlatform;
  className?: string;
}) {
  switch (platform) {
    case "youtube":
      return <Youtube className={className} />;
    case "instagram":
      return <Instagram className={className} />;
    case "tiktok":
      return <Clapperboard className={className} />;
    case "twitch":
      return <Twitch className={className} />;
    case "facebook":
      return <Facebook className={className} />;
    case "x":
      return <Twitter className={className} />;
    case "discord":
      return <MessageSquare className={className} />;
    default:
      return <Globe className={className} />;
  }
}
