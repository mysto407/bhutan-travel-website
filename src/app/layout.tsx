import { ReactNode } from 'react';
import { Metadata } from 'next';
import './globals.css';

// PrimeReact imports
import 'primereact/resources/themes/lara-light-indigo/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import 'primeflex/primeflex.css';


import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: {
    template: '%s | Bhutan Himalayan Travels',
    default: 'Bhutan Himalayan Travels',
  },
  description: 'Experience the beauty and culture of Bhutan with our specialized tour packages',
  openGraph: {
    title: 'Bhutan Himalayan Travels',
    description: 'Experience the beauty and culture of Bhutan with our specialized tour packages',
    images: [
      {
        url: 'https://yodselbhutan.com/images/herobanner.jpg',
        width: 1200,
        height: 630,
        alt: 'Bhutan Himalayan Travels',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bhutan Himalayan Travels',
    description: 'Experience the beauty and culture of Bhutan with our specialized tour packages',
    images: ['https://yodselbhutan.com/images/herobanner.jpg'],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Philosopher:wght@400;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Jura:wght@200;300;400&family=Montserrat:wght@400;500;600;700&family=Philosopher:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="layout-wrapper">
          <main className="main-content">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}