import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "imPACT — Partnership Alliance for Creators & Talent",
    template: "%s | imPACT Nepal",
  },
  description:
    "Where Creators Meet Opportunities. Nepal-based creator management, brand partnerships, content production, and entertainment network.",
  keywords: [
    "imPACT Nepal",
    "Creator Management Nepal",
    "Influencer Marketing Nepal",
    "Brand Partnerships",
    "Talent Agency Nepal",
  ],
  openGraph: {
    title: "imPACT — Where Creators Meet Opportunities",
    description:
      "Building creators. Connecting brands. Bringing entertainment to communities.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#17243B]">
        {children}
      </body>
    </html>
  );
}
