import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'ORB - AI-Powered Startup Management Platform',
  description: 'Streamline your startup operations with AI-powered insights, automated workflows, and intelligent decision-making tools.',
  keywords: 'startup, founders, AI platform, business automation, startup management, ORB',
  authors: [{ name: 'ORB' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#ff4d4d',
  openGraph: {
    title: 'ORB - AI-Powered Startup Management Platform',
    description: 'Streamline your startup operations with AI-powered insights, automated workflows, and intelligent decision-making tools.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}