import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Navbar, Footer } from "../components";
import "../styles/globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://global-erp-solutions.vercel.app'),
  title: "Global ERP Solutions | Expert Business Management Software",
  description: "Streamline operations with Global ERP Solutions. Tailored ERP software for manufacturing, retail, construction & healthcare. Request a free consultation.",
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
