import type { Metadata } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { AffiliateDisclosure } from "@/components/AffiliateDisclosure";
import { LegalDisclaimer } from "@/components/LegalDisclaimer";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "600", "700", "900"],
  style: ["normal"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vidpad.dev"),
  title: {
    default: "vidpad.dev — EU Regulation Explained for Online Business Owners",
    template: "%s | vidpad.dev",
  },
  description:
    "GDPR and EU e-commerce law in plain English for founders and small online businesses — every claim cited to the official source. Not legal advice.",
  keywords: [
    "GDPR compliance small business",
    "EU e-commerce law",
    "GDPR",
    "UK GDPR",
    "data processing agreement",
    "EU-US Data Privacy Framework",
    "Digital Services Act",
    "cookie consent",
    "distance selling regulations",
    "EU consumer rights online sellers",
  ],
  authors: [{ name: "Kyrylo Yurchenko", url: "https://vidpad.dev/about" }],
  creator: "vidpad.dev",
  publisher: "vidpad.dev",
  icons: {
    icon: "/v.svg",
    shortcut: "/v.svg",
    apple: "/v.svg",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_EU",
    url: "https://vidpad.dev",
    siteName: "vidpad.dev",
    title: "vidpad.dev — EU Regulation Explained for Online Business Owners",
    description:
      "GDPR and EU e-commerce law in plain English for founders and small online businesses — every claim cited to the official source.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "vidpad.dev" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@kyryloyurchenko",
    creator: "@kyryloyurchenko",
    title: "vidpad.dev — EU Regulation Explained for Online Business Owners",
    description:
      "GDPR and EU e-commerce law in plain English for founders and small online businesses — every claim cited to the official source.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${fraunces.variable} ${dmSans.variable} min-h-screen bg-white font-sans text-gray-900 antialiased`}
      >
        <div className="flex min-h-screen flex-col">
          <SiteNav />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-gray-100 bg-white px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Main row */}
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          {/* Brand */}
          <div className="max-w-sm">
            <Link href="/">
              <Image
                src="/vidpad.svg"
                alt="vidpad.dev"
                width={160}
                height={34}
                className="mb-4 h-7 w-auto opacity-90"
              />
            </Link>
            <p className="mb-5 text-sm leading-relaxed text-gray-500">
              EU regulation in plain English for online business owners — GDPR, data privacy, e-commerce and consumer law, always cited to the official source.
            </p>
            <div className="flex items-center gap-4 text-gray-400">
              <a
                href="https://github.com/kyryloyurchenko"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="transition-colors hover:text-gray-900"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.09.682-.217.682-.482 0-.237-.008-.868-.013-1.703-2.782.604-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.577.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                </svg>
              </a>
              <a
                href="https://x.com/kyryloyurchenko"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="transition-colors hover:text-gray-900"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.736-8.857L1.645 2.25h6.844l4.259 5.631 5.496-5.631zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com/in/kyryloyurchenko"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="transition-colors hover:text-gray-900"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Nav links */}
          <nav aria-label="Footer navigation" className="flex flex-col gap-3">
            <Link href="/articles" className="text-sm text-gray-500 transition-colors hover:text-gray-900">Articles</Link>
            <Link href="/about" className="text-sm text-gray-500 transition-colors hover:text-gray-900">About</Link>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-2 sm:text-left">
            <LegalDisclaimer variant="footer" />
            <AffiliateDisclosure />
          </div>
          <p className="shrink-0 text-xs text-gray-400">© {new Date().getFullYear()} vidpad.dev</p>
        </div>
      </div>
    </footer>
  );
}
