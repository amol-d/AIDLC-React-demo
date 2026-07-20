import './global.css';
import type { Metadata } from 'next';
import { FlavorBadge } from '../components/flavor-badge';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: 'AIDLC React Demo',
  description: 'AI-Driven Development Lifecycle — React reference app',
  manifest: '/manifest.webmanifest',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="app-header">
          <span className="app-header__title">AIDLC React Demo</span>
          <FlavorBadge />
        </header>
        <Providers>
          <main className="app-main">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
