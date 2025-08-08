import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "../components/Navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ClearLine Plumbing - Professional Plumbing Services",
  description: "Professional plumbing services for residential and commercial properties. Emergency repairs, installations, and maintenance. 24/7 emergency service available.",
  keywords: "plumbing, emergency plumbing, residential plumbing, commercial plumbing, plumbing repair, plumbing installation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <footer className="bg-gray-900 text-white py-8">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-4">ClearLine Plumbing</h3>
                <p className="text-gray-300">
                  Professional plumbing services you can trust. Available 24/7 for emergency repairs.
                  Serving residential and commercial properties with quality workmanship.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
                <p className="text-gray-300 mb-2">📞 Phone: 0725 052 612</p>
                <p className="text-gray-300 mb-2">📧 Email: otienoj603@gmail.com</p>
                <p className="text-gray-300 mb-2">🚨 Emergency: 0725 052 612</p>
                <p className="text-gray-300">📍 Location: Migori County, Awendo Constituency</p>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Service Areas</h4>
                <p className="text-gray-300 mb-2">
                  • Migori County
                </p>
                <p className="text-gray-300 mb-2">
                  • Awendo Constituency
                </p>
                <p className="text-gray-300 mb-2">
                  • Surrounding Areas
                </p>
                <p className="text-gray-300">
                  • Residential & Commercial
                </p>
              </div>
            </div>
            <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
              <p>&copy; 2024 ClearLine Plumbing. All rights reserved. | Licensed & Insured</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
