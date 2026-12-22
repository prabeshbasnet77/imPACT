import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { getWebsiteSettings } from "@/lib/data";

export async function PublicShell({ children }: { children: React.ReactNode }) {
  const settings = await getWebsiteSettings();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} />
    </div>
  );
}
