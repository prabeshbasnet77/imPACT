"use client";

import { useState } from "react";
import { Save, Loader2, Check } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Service, WebsiteSettingsMap } from "@/types/database";

interface ContentManagerProps {
  initialSettings: WebsiteSettingsMap;
  initialServices: Service[];
}

export function ContentManager({
  initialSettings,
  initialServices,
}: ContentManagerProps) {
  const [hero, setHero] = useState(initialSettings.hero);
  const [about, setAbout] = useState(initialSettings.about);
  const [contact, setContact] = useState({
    email: initialSettings.contact.email,
    phones: initialSettings.contact.phones.join(" / "),
    location: initialSettings.contact.location,
  });
  const [socials, setSocials] = useState(initialSettings.socials);
  const [services, setServices] = useState<Service[]>(initialServices);

  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [savedKey, setSavedKey] = useState<string | null>(null);

  const saveSetting = async (key: string, value: object) => {
    const supabase = createClient();
    if (!supabase) return;
    setSavingKey(key);
    await supabase
      .from("website_settings")
      .upsert({ key, value }, { onConflict: "key" });
    setSavingKey(null);
    setSavedKey(key);
    setTimeout(() => setSavedKey(null), 1500);
  };

  const saveService = async (service: Service) => {
    const supabase = createClient();
    if (!supabase) return;
    setSavingKey(service.id);
    await supabase
      .from("services")
      .update({
        title: service.title,
        short_description: service.short_description,
        full_description: service.full_description,
      })
      .eq("id", service.id);
    setSavingKey(null);
    setSavedKey(service.id);
    setTimeout(() => setSavedKey(null), 1500);
  };

  return (
    <div className="space-y-8 max-w-5xl">
      <div>
        <h1 className="font-heading text-3xl font-bold text-[#07152F]">
          Website Content Management
        </h1>
        <p className="mt-1 text-sm text-[#17243B]/70">
          Update homepage headlines, About imPACT copy, services, contact
          details, and footer social links.
        </p>
      </div>

      {/* Homepage Hero */}
      <section className="rounded-3xl border border-[#17243B]/10 bg-white p-6 sm:p-8 space-y-4">
        <h2 className="font-heading text-xl font-bold text-[#07152F]">
          Homepage Hero
        </h2>
        <div className="space-y-3">
          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/65">
              Brand Statement
            </label>
            <Input
              value={hero.statement}
              onChange={(e) => setHero({ ...hero, statement: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/65">
              Main Headline
            </label>
            <Input
              value={hero.headline}
              onChange={(e) => setHero({ ...hero, headline: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/65">
              Subheading
            </label>
            <Textarea
              className="min-h-[80px]"
              value={hero.subheading}
              onChange={(e) => setHero({ ...hero, subheading: e.target.value })}
            />
          </div>
        </div>
        <Button onClick={() => saveSetting("hero", hero)} disabled={savingKey === "hero"}>
          {savingKey === "hero" ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : savedKey === "hero" ? (
            <Check className="h-4 w-4" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          Save Hero Copy
        </Button>
      </section>

      {/* About Page */}
      <section className="rounded-3xl border border-[#17243B]/10 bg-white p-6 sm:p-8 space-y-4">
        <h2 className="font-heading text-xl font-bold text-[#07152F]">
          About imPACT
        </h2>
        <div className="space-y-3">
          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/65">
              Company Story Intro
            </label>
            <Textarea
              value={about.story}
              onChange={(e) => setAbout({ ...about, story: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/65">
                Vision
              </label>
              <Input
                value={about.vision}
                onChange={(e) => setAbout({ ...about, vision: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/65">
                Mission
              </label>
              <Input
                value={about.mission}
                onChange={(e) => setAbout({ ...about, mission: e.target.value })}
              />
            </div>
          </div>
        </div>
        <Button onClick={() => saveSetting("about", about)} disabled={savingKey === "about"}>
          {savingKey === "about" ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : savedKey === "about" ? (
            <Check className="h-4 w-4" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          Save About Copy
        </Button>
      </section>

      {/* Contact & Footer Socials */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border border-[#17243B]/10 bg-white p-6 sm:p-8 space-y-4">
          <h2 className="font-heading text-xl font-bold text-[#07152F]">
            Contact Details
          </h2>
          <div className="space-y-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/65">
                Business Email
              </label>
              <Input
                value={contact.email}
                onChange={(e) => setContact({ ...contact, email: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/65">
                Phone / WhatsApp (separate with /)
              </label>
              <Input
                value={contact.phones}
                onChange={(e) => setContact({ ...contact, phones: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/65">
                Location
              </label>
              <Input
                value={contact.location}
                onChange={(e) => setContact({ ...contact, location: e.target.value })}
              />
            </div>
          </div>
          <Button
            onClick={() =>
              saveSetting("contact", {
                email: contact.email,
                phones: contact.phones
                  .split("/")
                  .map((p) => p.trim())
                  .filter(Boolean),
                location: contact.location,
              })
            }
            disabled={savingKey === "contact"}
          >
            {savedKey === "contact" ? (
              <Check className="h-4 w-4" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            Save Contact Info
          </Button>
        </section>

        <section className="rounded-3xl border border-[#17243B]/10 bg-white p-6 sm:p-8 space-y-4">
          <h2 className="font-heading text-xl font-bold text-[#07152F]">
            Footer Social Links
          </h2>
          <div className="space-y-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/65">
                Instagram URL
              </label>
              <Input
                value={socials.instagram || ""}
                onChange={(e) => setSocials({ ...socials, instagram: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/65">
                YouTube URL
              </label>
              <Input
                value={socials.youtube || ""}
                onChange={(e) => setSocials({ ...socials, youtube: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#17243B]/65">
                TikTok URL
              </label>
              <Input
                value={socials.tiktok || ""}
                onChange={(e) => setSocials({ ...socials, tiktok: e.target.value })}
              />
            </div>
          </div>
          <Button
            onClick={() => saveSetting("socials", socials)}
            disabled={savingKey === "socials"}
          >
            {savedKey === "socials" ? (
              <Check className="h-4 w-4" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            Save Social Links
          </Button>
        </section>
      </div>

      {/* Services Management */}
      <section className="rounded-3xl border border-[#17243B]/10 bg-white p-6 sm:p-8 space-y-6">
        <h2 className="font-heading text-xl font-bold text-[#07152F]">
          Services
        </h2>
        <div className="space-y-6">
          {services.map((srv) => (
            <div
              key={srv.id}
              className="rounded-2xl border border-[#17243B]/10 bg-[#EEF4FF]/30 p-5 space-y-3"
            >
              <Input
                value={srv.title}
                onChange={(e) =>
                  setServices((prev) =>
                    prev.map((s) =>
                      s.id === srv.id ? { ...s, title: e.target.value } : s
                    )
                  )
                }
                className="font-heading font-bold bg-white"
              />
              <Input
                value={srv.short_description}
                onChange={(e) =>
                  setServices((prev) =>
                    prev.map((s) =>
                      s.id === srv.id
                        ? { ...s, short_description: e.target.value }
                        : s
                    )
                  )
                }
                className="bg-white"
              />
              <Textarea
                className="min-h-[80px] bg-white"
                value={srv.full_description}
                onChange={(e) =>
                  setServices((prev) =>
                    prev.map((s) =>
                      s.id === srv.id
                        ? { ...s, full_description: e.target.value }
                        : s
                    )
                  )
                }
              />
              <Button
                size="sm"
                onClick={() => saveService(srv)}
                disabled={savingKey === srv.id}
              >
                {savedKey === srv.id ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                Update Service
              </Button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
