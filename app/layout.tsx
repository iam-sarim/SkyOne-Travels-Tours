import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Sky One Travel & Tours | Your Journey, Our Passion",
  description:
    "Registered travel agency offering air tickets, Umrah packages, tour packages, and visit visa assistance. Based in Peshawar, Pakistan.",

  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },

  keywords: [
    "Sky One Travel",
    "travel agency Peshawar",
    "Umrah packages Pakistan",
    "visit visa assistance",
    "tour packages Pakistan",
    "air tickets Peshawar",
  ],

  openGraph: {
    title: "Sky One Travel & Tours | Your Journey, Our Passion",
    description:
      "Air tickets, Umrah packages, tour packages, and visit visa assistance — a registered travel agency based in Peshawar, Pakistan.",
    url: "https://[your-domain-here].com",
    siteName: "Sky One Travel & Tours",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Sky One Travel & Tours",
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
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-navy">
        {" "}
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
