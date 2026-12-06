import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import Navbar from "@/components/Navbar";
config.autoAddCss = false;

// app/layout.tsx
import Link from 'next/link';
import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = {
 title: { template: '%s | My Blog', default: 'My Blog' },
 description: 'บล็อกส่วนตัว สร้างด้วย Next.js + TypeScript',
};

export default function RootLayout({
 children,
}: {
 children: React.ReactNode;
}) {
 return (
 <html lang="th">
 <body className="bg-gray-50 min-h-screen">
<Navbar/>
 <div className="max-w-4xl mx-auto py-8 px-4">
 {children}
 </div>
 <footer className="text-center py-6 text-gray-400 text-sm border-t mt-8">
 <p>© 2026 My Blog — สร้างด้วย Next.js + TypeScript</p>
 <p className="mt-1">0214321 Web App Design & Development</p>
 </footer>
 </body>
 </html>
 );
}
