import React from 'react';
import './global.css';
import { Analytics } from '@vercel/analytics/next';
import { SITE_METADATA } from '@/app/constants/site-metadata';
import { WhatsAppButton } from '@/app/components/button';
import { EnquiryDialog } from '@/app/components/enquiry/enquiry-dialog';
import { EnquiryProvider } from '@/app/components/enquiry/enquiry-provider';
import { albertSans, inter, newsreader } from '@/app/components/fonts/fonts';
import { Footer } from '@/app/components/footer/footer';
import { Header } from '@/app/components/header/header';
import { GoogleTag, GoogleTagDataLayer, NoScripts } from '@/app/components/scripts';

export const metadata = SITE_METADATA;

export const viewport = {
  themeColor: '#faf9f5',
};

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props;

  return (
    <html lang="en">
      <head>
        <GoogleTagDataLayer />
      </head>
      <body
        className={`${albertSans.variable} ${newsreader.variable} ${inter.variable} min-h-screen overflow-x-clip bg-background font-sans text-body-md text-foreground antialiased selection:bg-secondary`}
      >
        <NoScripts />
        <EnquiryProvider>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
          <EnquiryDialog />
        </EnquiryProvider>
        <GoogleTag />
        <Analytics />
      </body>
    </html>
  );
}
