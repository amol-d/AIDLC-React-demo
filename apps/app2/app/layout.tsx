import './global.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AIDLC React Demo — app2',
  description: 'Minimal second app proving multi-app support',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
