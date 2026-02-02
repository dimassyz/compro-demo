import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

// Heading font - geometric and industrial
const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

// Body font - clean and professional
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: '%s | PT Jaya Abadi',
    default: 'PT Jaya Abadi - Premium Rice Husk Ash Supplier',
  },
  description: 'Indonesia\'s leading supplier of High Silica Rice Husk Ash for Green Concrete and Steel Manufacturing.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0f172a',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html className="scroll-smooth">
      <body
        className={`${plusJakartaSans.variable} ${inter.variable} font-sans antialiased bg-zinc-50 text-slate-900`}
      >
        {children}
      </body>
    </html>
  );
}
