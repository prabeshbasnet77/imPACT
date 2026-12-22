import Link from "next/link";
import { Mail, Phone, MapPin, Globe } from "lucide-react";
import { ImpactLogo } from "@/components/brand/impact-logo";
import { SocialIcon } from "@/components/creators/social-icon";
import type { WebsiteSettingsMap } from "@/types/database";

interface FooterProps {
  settings: WebsiteSettingsMap;
}

export function Footer({ settings }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#07152F] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <ImpactLogo variant="light" />
            <p className="text-sm font-medium text-[#58D8FF]">
              {settings.hero.statement}
            </p>
            <p className="text-sm leading-relaxed text-white/70 max-w-sm">
              Where Creators Meet Opportunities. We Connect. We Collaborate. We
              Create Impact across Nepal&apos;s digital creator economy.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {settings.socials.instagram && (
                <a
                  href={settings.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="imPACT Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#1746E8] transition-colors"
                >
                  <SocialIcon platform="instagram" className="h-4 w-4" />
                </a>
              )}
              {settings.socials.youtube && (
                <a
                  href={settings.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="imPACT YouTube"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#1746E8] transition-colors"
                >
                  <SocialIcon platform="youtube" className="h-4 w-4" />
                </a>
              )}
              {settings.socials.tiktok && (
                <a
                  href={settings.socials.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="imPACT TikTok"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#1746E8] transition-colors"
                >
                  <Globe className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white/90">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link href="/" className="hover:text-[#58D8FF] transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-[#58D8FF] transition-colors">About imPACT</Link></li>
              <li><Link href="/creators" className="hover:text-[#58D8FF] transition-colors">Our Creators</Link></li>
              <li><Link href="/for-brands" className="hover:text-[#58D8FF] transition-colors">For Brands</Link></li>
              <li><Link href="/for-creators" className="hover:text-[#58D8FF] transition-colors">For Creators</Link></li>
              <li><Link href="/contact" className="hover:text-[#58D8FF] transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white/90">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link href="/services#creator-management" className="hover:text-[#58D8FF] transition-colors">Creator Management</Link></li>
              <li><Link href="/services#brand-partnerships" className="hover:text-[#58D8FF] transition-colors">Brand Partnerships</Link></li>
              <li><Link href="/services#content-production" className="hover:text-[#58D8FF] transition-colors">Content &amp; Production</Link></li>
              <li><Link href="/services#events-entertainment" className="hover:text-[#58D8FF] transition-colors">Events &amp; Entertainment</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white/90">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-[#58D8FF] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${settings.contact.email}`}
                  className="hover:text-[#58D8FF] transition-colors break-all"
                >
                  {settings.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-[#58D8FF] shrink-0 mt-0.5" />
                <span>{settings.contact.phones.join(" / ")}</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#58D8FF] shrink-0 mt-0.5" />
                <span>{settings.contact.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>
            &copy; {year} imPACT — Partnership Alliance for Creators &amp; Talent.
            All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/admin/login" className="hover:text-white transition-colors">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
