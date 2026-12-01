'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Sparkles, Search, Clock, CheckCircle, Calendar, ArrowRight } from 'lucide-react';
import { useSpa } from '@/context/SpaContext';

export default function ServicesPage() {
  const { services } = useSpa();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Massage', 'Ayurveda', 'Facial', 'Body Scrub', 'Couples'];

  const filteredServices = services.filter(service => {
    const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory;
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          service.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs sm:text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4 text-amber-400" />
            Complete Spa Menu & Pricing
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold tracking-tight mb-6">
            Rejuvenating Treatments in Dharwad
          </h1>
          <p className="text-stone-300 text-base sm:text-lg">
            Choose from our extensive range of traditional Ayurvedic therapies, deep tissue massages, and glowing facials crafted for your ultimate wellbeing.
          </p>
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-12 bg-stone-900/60 p-4 rounded-2xl border border-stone-800 backdrop-blur-md">
          {/* Categories */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition ${
                  selectedCategory === cat
                    ? 'gold-bg-gradient text-stone-950 font-semibold shadow'
                    : 'bg-stone-800/80 text-stone-300 hover:bg-stone-800 hover:text-stone-100 border border-stone-700/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="text"
              placeholder="Search treatments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-stone-950 border border-stone-800 rounded-xl pl-10 pr-4 py-2 text-sm text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500 transition"
            />
          </div>
        </div>

        {/* Services Grid */}
        {filteredServices.length === 0 ? (
          <div className="text-center py-20 bg-stone-950 rounded-3xl border border-stone-800">
            <p className="text-stone-400 text-lg mb-4">No treatments found matching your criteria.</p>
            <button
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
              className="px-6 py-2.5 rounded-xl gold-bg-gradient text-stone-950 font-semibold text-sm"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => (
              <div 
                key={service.id}
                className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden shadow-xl hover:border-amber-500/50 transition duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-60 w-full overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.name}
                      fill
                      referrerPolicy="no-referrer"
                      className="object-cover group-hover:scale-110 transition duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-stone-950/80 backdrop-blur-md text-amber-400 text-xs font-semibold border border-amber-500/30">
                      {service.category}
                    </span>
                    <span className="absolute top-4 right-4 px-3.5 py-1 rounded-full gold-bg-gradient text-stone-950 text-xs font-bold shadow">
                      ₹{service.price}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 text-stone-400 text-xs mb-2">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      <span>{service.duration} session</span>
                    </div>
                    <h3 className="text-xl font-serif font-bold text-stone-100 mb-2 group-hover:text-amber-400 transition">
                      {service.name}
                    </h3>
                    <p className="text-stone-400 text-sm leading-relaxed mb-4">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 border-t border-stone-800/80 flex items-center justify-between">
                  <span className="text-xs text-stone-400 flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> Professional Grade
                  </span>
                  <Link
                    href={`/booking?serviceId=${service.id}`}
                    className="px-5 py-2.5 rounded-xl gold-bg-gradient text-stone-950 text-xs font-semibold shadow hover:opacity-90 transition flex items-center gap-1.5"
                  >
                    <Calendar className="w-3.5 h-3.5" /> Book Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
