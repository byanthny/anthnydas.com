import NavBar from "@/components/NavBar"
import { Analytics } from "@vercel/analytics/react"
import type { Metadata } from "next"
import {
  author,
  keywords,
  siteDescription,
  siteName,
  siteUrl,
} from "@/lib/site"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  keywords,
  authors: [{ name: author, url: siteUrl }],
  creator: author,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName,
    url: siteUrl,
    title: siteName,
    description: siteDescription,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="ad" data-tint="cyan">
      <body className="bg-ink text-fg">
        <NavBar />
        <div className="px-5 sm:px-[10%] md:px-[16%] lg:px-[20%] pt-20">
          {/* nested: the content pads a touch less than the nav (20px vs 24px), so it sits just
              inside the nav's outline and a little outside its text */}
          <div className="px-5">{children}</div>
        </div>
        <Analytics />
      </body>
    </html>
  )
}
