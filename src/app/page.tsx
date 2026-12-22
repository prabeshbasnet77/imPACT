import { PublicShell } from "@/components/layout/public-shell";
import { HomeSections } from "@/components/home/home-sections";
import { getCreators, getServices, getWebsiteSettings } from "@/lib/data";

export const revalidate = 60;

export default async function HomePage() {
  const [settings, services, creators] = await Promise.all([
    getWebsiteSettings(),
    getServices(),
    getCreators({ featuredOnly: true }),
  ]);

  return (
    <PublicShell>
      <HomeSections
        settings={settings}
        services={services}
        creators={creators}
      />
    </PublicShell>
  );
}
