'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Sparkles, 
  Menu, 
  X, 
  Phone, 
  Calendar, 
  ShieldAlert, 
  Clock, 
  MapPin, 
  Facebook, 
  Instagram, 
  MessageCircle 
} from 'lucide-react';
import { useSpa } from '@/context/SpaContext';

export default function Navbar() {
  const pathname = usePathname();
  const { companyInfo } = useSpa();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Therapists', href: '/staff' },
    { name: 'Book Appointment', href: '/booking' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
    { name: 'Admin Dashboard', href: '/admin', highlight: true }
  ];

  return (
    <header className="sticky top-0 z-50 bg-stone-950/90 backdrop-blur-md border-b border-stone-800 text-stone-100">
      {/* Top Bar with Contact & Socials */}
      <div className="hidden lg:flex items-center justify-between px-6 py-2 bg-stone-900 border-b border-stone-800 text-xs text-stone-400">
        <div className="flex items-center space-x-6">
          <span className="flex items-center gap-1 text-stone-300">
            <MapPin className="w-3.5 h-3.5 text-amber-500" />
            {companyInfo.address}, {companyInfo.city}
          </span>
          <span className="flex items-center gap-1 text-stone-300">
            <Clock className="w-3.5 h-3.5 text-amber-500" />
            {companyInfo.hours}
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <a href={`tel:${companyInfo.phone}`} className="flex items-center gap-1 hover:text-amber-400 transition">
            <Phone className="w-3.5 h-3.5 text-amber-500" />
            {companyInfo.phone}
          </a>
          <div className="flex items-center space-x-3 pl-4 border-l border-stone-700">
            <a href={companyInfo.socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition" aria-label="Facebook">
              <Facebook className="w-3.5 h-3.5" />
            </a>
            <a href={companyInfo.socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition" aria-label="Instagram">
              <Instagram className="w-3.5 h-3.5" />
            </a>
            <a href={companyInfo.socialLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition" aria-label="WhatsApp">
              <MessageCircle className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-full gold-bg-gradient flex items-center justify-center shadow-lg shadow-amber-900/30 group-hover:scale-105 transition duration-300">
              <Sparkles className="w-6 h-6 text-stone-950" />
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-serif font-bold tracking-wide gold-gradient block">
                {companyInfo.name}
              </span>
              <span className="text-[10px] tracking-widest text-amber-400 uppercase font-sans block">
                Luxury Spa & Wellness • Dharwad
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition duration-200 ${
                    link.highlight
                      ? 'bg-amber-500/10 border border-amber-500/40 text-amber-400 hover:bg-amber-500/20'
                      : isActive
                      ? 'bg-stone-800 text-amber-400'
                      : 'text-stone-300 hover:bg-stone-900 hover:text-stone-100'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Action CTA Button */}
          <div className="hidden lg:flex items-center space-x-3">
            <Link
              href="/booking"
              className="px-5 py-2.5 rounded-xl gold-bg-gradient text-stone-950 font-semibold text-sm shadow-md hover:opacity-95 transition transform hover:-translate-y-0.5 flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              Book Appointment
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-stone-900 text-stone-300 hover:text-amber-400 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-stone-900 border-b border-stone-800 px-4 pt-3 pb-6 space-y-2 animate-fadeIn">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-lg text-base font-medium transition ${
                  link.highlight
                    ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                    : isActive
                    ? 'bg-stone-800 text-amber-400'
                    : 'text-stone-300 hover:bg-stone-800/60'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <div className="pt-2 border-t border-stone-800 flex flex-col gap-2">
            <Link
              href="/booking"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 rounded-xl gold-bg-gradient text-stone-950 font-semibold text-center shadow flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              Book Appointment Now
            </Link>
            <a
              href={`tel:${companyInfo.phone}`}
              className="w-full py-2.5 bg-stone-800 text-stone-200 rounded-xl text-center font-medium text-sm flex items-center justify-center gap-2 hover:bg-stone-700"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              Call: {companyInfo.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
