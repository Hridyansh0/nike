import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nike Store | Just Do It",
  description:
    "Shop the latest Nike shoes for men and women. Air Max, Air Force 1, Dunks, Jordan, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0a0a0a] text-white">
        <Navbar />
        <main className="flex-1 pt-16">{children}</main>
        <footer className="bg-black border-t border-white/5 py-12 mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <svg className="h-8 w-8 fill-white mb-4" viewBox="0 0 24 24">
                  <path d="M21 8.719L7.836 14.303C6.74 14.768 5.818 15 5.075 15c-.836 0-1.445-.295-1.819-.884-.485-.76-.273-1.982.559-3.272.494-.754 1.122-1.446 1.734-2.108-.144.234-1.415 2.349-.025 3.345.275.197.618.281 1.02.281.578 0 1.292-.202 2.149-.592L21 8.719z" />
                </svg>
                <p className="text-gray-500 text-sm">
                  Bringing inspiration and innovation to every athlete in the
                  world.
                </p>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-3">Shop</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>Men&apos;s Shoes</li>
                  <li>Women&apos;s Shoes</li>
                  <li>New Arrivals</li>
                  <li>Best Sellers</li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-3">Help</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>Order Status</li>
                  <li>Shipping &amp; Delivery</li>
                  <li>Returns</li>
                  <li>Contact Us</li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-3">About</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>About Nike</li>
                  <li>Sustainability</li>
                  <li>Careers</li>
                  <li>News</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-white/5 mt-8 pt-8 text-center text-gray-600 text-sm">
              &copy; {new Date().getFullYear()} Nike Store. All rights reserved.
              This is a demo project.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
