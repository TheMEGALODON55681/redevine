import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
})


export const metadata = {
  title: "Redivine – Sustainable Ritual Recycling",
  description: "Transforming temple offerings into eco-friendly products. A step towards sustainability.",
  openGraph: {
    title: "Redivine – Sustainable Ritual Recycling",
    description: "Turning flowers & milk into incense, compost, and more.",
    url: "https://your-deployed-domain.com", // replace with your real domain
    siteName: "Redivine",
  },
  twitter: {
    card: "summary_large_image",
    title: "Redivine – Sustainable Ritual Recycling",
    description: "Transforming offerings into sustainable living.",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${inter.variable} ${playfair.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
