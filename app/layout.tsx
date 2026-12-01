import type {Metadata} from 'next';
import './globals.css'; // Global styles
import { SpaProvider } from '@/context/SpaContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { MessageCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Golden Spa Dharwad | Luxury Wellness & Massage Spa',
  description: 'Experience pure relaxation at Golden Spa Dharwad. Professional massages, Ayurvedic treatments, facials, and expert therapists. Book your appointment online.',
  openGraph: {
    title: 'Golden Spa Dharwad | Luxury Wellness & Massage Spa',
    description: 'Experience pure relaxation at Golden Spa Dharwad. Professional massages, Ayurvedic treatments, facials, and expert therapists.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Golden Spa Dharwad | Luxury Wellness & Massage Spa',
    description: 'Experience pure relaxation at Golden Spa Dharwad. Professional massages, Ayurvedic treatments, facials, and expert therapists.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className="bg-stone-950 text-stone-100 antialiased selection:bg-amber-500 selection:text-stone-950">
        <SpaProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />

          {/* Floating WhatsApp Quick Chat Button */}
          <a
            href="https://wa.me/919880123456"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-emerald-500 text-stone-950 flex items-center justify-center shadow-2xl hover:scale-110 transition duration-300"
          >
            <MessageCircle className="w-7 h-7 fill-stone-950 text-emerald-500" />
          </a>
        </SpaProvider>
      </body>
    </html>
  );
}
