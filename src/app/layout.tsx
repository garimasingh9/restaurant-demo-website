import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Best Non Veg Restaurant in Bareilly | Royal Zaika Lounge",
  description: "Premium Mughlai restaurant serving biryani, kebabs, tandoori dishes, desserts, and beverages in Bareilly.",
  openGraph: {
    title: "Best Non Veg Restaurant in Bareilly | Royal Zaika Lounge",
    description: "Premium Mughlai restaurant serving biryani, kebabs, tandoori dishes, desserts, and beverages in Bareilly.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth antialiased`}>
      <body className="min-h-screen flex flex-col bg-black text-[#ededed]">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
