import type { Metadata } from "next";
import { Space_Grotesk, Lexend } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gaurav-portfolio.vercel.app"),
  title: "Gaurav Yadav | Full-Stack Developer",
  description:
    "Full-Stack MERN Developer based in Pune, Maharashtra. Proficient in React, Node.js, Express, MongoDB, and Next.js. Building fast, clean web applications.",
  keywords: [
    "Gaurav Yadav",
    "Full-Stack Developer",
    "MERN Stack",
    "React",
    "Node.js",
    "Portfolio",
    "Pune",
  ],
  openGraph: {
    title: "Gaurav Yadav | Full-Stack Developer",
    description:
      "Full-Stack MERN Developer based in Pune. Building fast, clean web applications.",
    url: "https://gaurav-portfolio.vercel.app",
    siteName: "Gaurav Yadav Portfolio",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Gaurav Yadav - Full-Stack Developer",
      },
    ],
    locale: "en_US",
    type: "website",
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
      className={`${spaceGrotesk.variable} ${lexend.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
