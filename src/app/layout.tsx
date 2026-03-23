import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Navbar, Footer } from "../components";
import "../styles/globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Global ERP Solutions",
  description: "Enterprise Resource Planning for Global Businesses",
  icons: {
    icon: [
      { url: '/icon.png', href: '/icon.png' },
    ],
    shortcut: '/icon.png',
    apple: '/icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className={`${inter.className} min-h-full flex flex-col`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
