'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Sparkles, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Facebook, 
  Instagram, 
  MessageCircle, 
  Heart, 
  ShieldCheck 
} from 'lucide-react';
import { useSpa } from '@/context/SpaContext';

export default function Footer() {
  const { companyInfo, services } = useSpa();

  return (
    <footer className="bg-stone-950 border-t border-stone-800 text-stone-300 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Col 1: About Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full gold-bg-gradient flex items-center justify-center shadow-md">
                <Sparkles className="w-5 h-5 text-stone-950" />
              </div>
              <span className="text-xl font-serif font-bold gold-gradient">
                {companyInfo.name}
              </span>
            </div>
            <p className="text-sm text-stone-400 leading-relaxed">
              {companyInfo.tagline}. Step into a haven of tranquility in Dharwad where ancient Ayurvedic wisdom meets modern luxury therapies.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <a 
                href={companyInfo.socialLinks.facebook} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-300 hover:text-amber-400 hover:border-amber-500/50 transition"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href={companyInfo.socialLinks.instagram} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-300 hover:text-amber-400 hover:border-amber-500/50 transition"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href={companyInfo.socialLinks.whatsapp} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-300 hover:text-emerald-400 hover:border-emerald-500/50 transition"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-stone-100 font-serif font-semibold text-base border-b border-stone-800 pb-2">
              Explore Spa
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-amber-400 transition flex items-center gap-2">
                  <span className="text-amber-500">›</span> Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-amber-400 transition flex items-center gap-2">
                  <span className="text-amber-500">›</span> Luxury Services & Menu
                </Link>
              </li>
              <li>
                <Link href="/staff" className="hover:text-amber-400 transition flex items-center gap-2">
                  <span className="text-amber-500">›</span> Expert Therapists
                </Link>
              </li>
              <li>
                <Link href="/booking" className="hover:text-amber-400 transition flex items-center gap-2">
                  <span className="text-amber-500">›</span> Book Appointment Online
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-amber-400 transition flex items-center gap-2">
                  <span className="text-amber-500">›</span> Wellness Blog & Tips
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-amber-400 transition flex items-center gap-2">
                  <span className="text-amber-500">›</span> Contact & Location
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Popular Treatments */}
          <div className="space-y-4">
            <h3 className="text-stone-100 font-serif font-semibold text-base border-b border-stone-800 pb-2">
              Top Treatments
            </h3>
            <ul className="space-y-2.5 text-sm">
              {services.slice(0, 5).map(s => (
                <li key={s.id}>
                  <Link href="/services" className="hover:text-amber-400 transition flex items-center justify-between">
                    <span className="truncate">{s.name}</span>
                    <span className="text-amber-500 text-xs font-medium">₹{s.price}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div className="space-y-4">
            <h3 className="text-stone-100 font-serif font-semibold text-base border-b border-stone-800 pb-2">
              Visit Us in Dharwad
            </h3>
            <ul className="space-y-3 text-sm text-stone-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-1" />
                <span>{companyInfo.address}, {companyInfo.city}, {companyInfo.state} - {companyInfo.pincode}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <a href={`tel:${companyInfo.phone}`} className="hover:text-amber-400 transition">
                  {companyInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                <a href={`mailto:${companyInfo.email}`} className="hover:text-amber-400 transition">
                  {companyInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-amber-500 shrink-0 mt-1" />
                <span>{companyInfo.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright & admin link */}
        <div className="pt-8 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} {companyInfo.name}. All rights reserved. Crafted for ultimate relaxation.</p>
          <div className="flex items-center space-x-6">
            <Link href="/admin" className="text-amber-500/80 hover:text-amber-400 transition font-medium">
              Admin Dashboard Login
            </Link>
            <span className="flex items-center gap-1 text-stone-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> 100% Certified Therapists
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
