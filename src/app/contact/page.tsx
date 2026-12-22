import type { Metadata } from "next";
import { PublicShell } from "@/components/layout/public-shell";
import { ContactView } from "@/components/contact/contact-view";
import { getWebsiteSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact imPACT Nepal — Business email contactimpactnepal@gmail.com, Phone/WhatsApp 9768747788 / 9749849144.",
};

export default async function ContactPage() {
  const settings = await getWebsiteSettings();

  return (
    <PublicShell>
      <ContactView settings={settings} />
    </PublicShell>
  );
}
