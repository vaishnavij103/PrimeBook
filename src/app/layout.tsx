
import type {Metadata} from 'next';
import './globals.css';
import { ThemeProvider } from '@/context/ThemeContext';
import { AuthProvider } from '@/context/AuthContext';
import { LocationProvider } from '@/context/LocationContext';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'PrimeBook | Meeting Room Booking',
  description: 'Modern SaaS solution for meeting room management',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased min-h-screen bg-background">
        <AuthProvider>
          <LocationProvider>
            <ThemeProvider>
              {children}
              <Toaster />
            </ThemeProvider>
          </LocationProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
