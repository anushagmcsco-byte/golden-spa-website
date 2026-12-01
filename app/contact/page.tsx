'use client';

import React, { useState } from 'react';
import { 
  Sparkles, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageCircle, 
  Facebook, 
  Instagram, 
  Send, 
  CheckCircle,
  ExternalLink
} from 'lucide-react';
import { useSpa } from '@/context/SpaContext';

export default function ContactPage() {
  const { companyInfo, addEnquiry } = useSpa();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !message) {
      alert('Please fill in your name, phone number, and message.');
      return;
    }

    addEnquiry({
      name,
      email: email || 'contact@example.com',
      phone,
      subject: subject || 'General Enquiry',
      message
    });

    setSubmitted(true);
    setName('');
    setEmail('');
    setPhone('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs sm:text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4 text-amber-400" />
            Get in Touch With Golden Spa
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold tracking-tight mb-6">
            Contact & Location
          </h1>
          <p className="text-stone-300 text-base sm:text-lg">
            Have questions about our treatments or want to book a private group package? Reach out to our Dharwad sanctuary team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Details & Socials */}
          <div className="space-y-8">
            <div className="bg-stone-900 border border-stone-800 rounded-3xl p-8 shadow-xl space-y-6">
              <h2 className="text-2xl font-serif font-bold text-stone-100">
                Golden Spa Dharwad Sanctuary
              </h2>
              <p className="text-stone-300 text-sm leading-relaxed">
                Conveniently located near Jubilee Circle with ample parking and a serene, calming environment.
              </p>

              <ul className="space-y-4 text-sm text-stone-300 pt-2">
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl gold-bg-gradient flex items-center justify-center shrink-0 shadow">
                    <MapPin className="w-5 h-5 text-stone-950" />
                  </div>
                  <div>
                    <strong className="block text-stone-100 font-semibold mb-0.5">Address</strong>
                    <span className="text-stone-400">{companyInfo.address}, {companyInfo.city}, {companyInfo.state} - {companyInfo.pincode}</span>
                  </div>
                </li>

                <li className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl gold-bg-gradient flex items-center justify-center shrink-0 shadow">
                    <Phone className="w-5 h-5 text-stone-950" />
                  </div>
                  <div>
                    <strong className="block text-stone-100 font-semibold mb-0.5">Phone Enquiry</strong>
                    <a href={`tel:${companyInfo.phone}`} className="text-amber-400 hover:underline">{companyInfo.phone}</a>
                  </div>
                </li>

                <li className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl gold-bg-gradient flex items-center justify-center shrink-0 shadow">
                    <Mail className="w-5 h-5 text-stone-950" />
                  </div>
                  <div>
                    <strong className="block text-stone-100 font-semibold mb-0.5">Email Support</strong>
                    <a href={`mailto:${companyInfo.email}`} className="text-amber-400 hover:underline">{companyInfo.email}</a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl gold-bg-gradient flex items-center justify-center shrink-0 shadow">
                    <Clock className="w-5 h-5 text-stone-950" />
                  </div>
                  <div>
                    <strong className="block text-stone-100 font-semibold mb-0.5">Working Hours</strong>
                    <span className="text-stone-400">{companyInfo.hours}</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Social Media Links Card */}
            <div className="bg-stone-900 border border-stone-800 rounded-3xl p-8 shadow-xl space-y-4">
              <h3 className="text-lg font-serif font-bold text-stone-100">
                Connect on Social Media
              </h3>
              <p className="text-stone-400 text-xs">
                Follow Golden Spa Dharwad for wellness tips, seasonal discounts, and client testimonials.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a 
                  href={companyInfo.socialLinks.facebook} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-stone-950 border border-stone-800 flex items-center gap-2 text-stone-300 hover:text-amber-400 hover:border-amber-500/50 transition text-xs font-semibold"
                >
                  <Facebook className="w-4 h-4 text-blue-500" /> Facebook <ExternalLink className="w-3 h-3 ml-1 text-stone-500" />
                </a>
                <a 
                  href={companyInfo.socialLinks.instagram} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-stone-950 border border-stone-800 flex items-center gap-2 text-stone-300 hover:text-amber-400 hover:border-amber-500/50 transition text-xs font-semibold"
                >
                  <Instagram className="w-4 h-4 text-pink-500" /> Instagram <ExternalLink className="w-3 h-3 ml-1 text-stone-500" />
                </a>
                <a 
                  href={companyInfo.socialLinks.whatsapp} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-stone-950 border border-stone-800 flex items-center gap-2 text-stone-300 hover:text-emerald-400 hover:border-emerald-500/50 transition text-xs font-semibold"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" /> WhatsApp Direct <ExternalLink className="w-3 h-3 ml-1 text-stone-500" />
                </a>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="bg-stone-900 border border-stone-800 rounded-3xl p-8 shadow-xl">
            {submitted ? (
              <div className="text-center py-20 space-y-4">
                <div className="w-16 h-16 rounded-full gold-bg-gradient flex items-center justify-center mx-auto shadow-lg">
                  <CheckCircle className="w-8 h-8 text-stone-950" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-stone-100">Enquiry Received!</h3>
                <p className="text-stone-300 text-sm max-w-sm mx-auto">
                  Thank you for reaching out. Our receptionist will get back to you via phone or email shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 px-6 py-2.5 rounded-xl gold-bg-gradient text-stone-950 font-semibold text-xs"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h2 className="text-2xl font-serif font-bold text-stone-100 mb-1">Send Us a Message</h2>
                  <p className="text-xs text-stone-400">Fill out the form below and our team will respond promptly.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1.5">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Deshpande"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-stone-100 text-sm focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1.5">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 98801 12345"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-stone-100 text-sm focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1.5">Email Address</label>
                    <input
                      type="email"
                      placeholder="e.g. rahul@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-stone-100 text-sm focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1.5">Subject</label>
                    <input
                      type="text"
                      placeholder="e.g. Couples package pricing"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-stone-100 text-sm focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1.5">Your Message *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="How can we assist you with your relaxation and spa experience?"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-stone-100 text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl gold-bg-gradient text-stone-950 font-bold text-sm shadow-lg hover:opacity-95 transition flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" /> Send Enquiry Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
