import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'AI ControlTower for Founders - One cockpit for your startup',
  description: 'Get your daily briefing: top 3 priorities, company/project health, and AI meeting notes — all in one place.',
  keywords: 'startup, founders, AI dashboard, project management, business intelligence',
  authors: [{ name: 'AI ControlTower' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#ff4d4d',
  openGraph: {
    title: 'AI ControlTower for Founders - One cockpit for your startup',
    description: 'Get your daily briefing: top 3 priorities, company/project health, and AI meeting notes — all in one place.',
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