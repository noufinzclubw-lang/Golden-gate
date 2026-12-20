import './globals.css';
import Script from 'next/script';
import { Cinzel, Inter } from 'next/font/google';
import Header from '@/components/client/Header';
import Footer from '@/components/Footer';
import Floating from '@/components/client/Floating';
import Preloader from '@/components/client/Preloader';
import { QuoteModal } from '@/components/client/EnquiryForm';
import { JsonLd } from '@/components/ui';
import { site } from '@/lib/site';
import { orgLd } from '@/lib/seo';

const head = Cinzel({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-head', display: 'swap' });
const body = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const GA = process.env.NEXT_PUBLIC_GA4_ID, PX = process.env.NEXT_PUBLIC_META_PIXEL_ID;

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Facilities Management & Manpower Supply Dubai | Golden Gate', template: '%s | Golden Gate FMS' },
  description: 'Golden Gate: facilities management company in Dubai offering HR management, manpower supply and ethical recruitment of skilled workers from India.',
  verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined },
  robots: { index: true, follow: true },
};
export const viewport = { themeColor: '#0A0A0B', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en-AE" className={`${head.variable} ${body.variable}`}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Preloader />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Floating />
        <QuoteModal />
        <JsonLd data={orgLd()} />
        {GA && <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('consent','default',{analytics_storage:localStorage.getItem('gg-cookie')==='all'?'granted':'denied',ad_storage:'denied'});gtag('js',new Date());gtag('config','${GA}');`}</Script>
        </>}
        {PX && <Script id="pixel" strategy="lazyOnload">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PX}');fbq('track','PageView');`}</Script>}
      </body>
    </html>
  );
}
