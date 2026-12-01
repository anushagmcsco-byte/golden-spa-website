'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Sparkles, Star, Calendar, Award, CheckCircle } from 'lucide-react';
import { useSpa } from '@/context/SpaContext';

export default function StaffPage() {
  const { staff } = useSpa();

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs sm:text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4 text-amber-400" />
            Certified Wellness Experts
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold tracking-tight mb-6">
            Meet Our Master Therapists
          </h1>
          <p className="text-stone-300 text-base sm:text-lg">
            Our team brings years of specialized international and traditional Ayurvedic expertise to ensure your utmost relaxation and healing.
          </p>
        </div>

        {/* Staff Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {staff.map((member) => (
            <div 
              key={member.id}
              className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden shadow-xl hover:border-amber-500/50 transition duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="relative h-80 w-full overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    referrerPolicy="no-referrer"
                    className="object-cover group-hover:scale-105 transition duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent" />
                  <div className="absolute top-4 right-4 bg-stone-950/80 backdrop-blur-md px-3 py-1 rounded-full border border-amber-500/30 flex items-center gap-1.5 text-amber-400 text-xs font-bold">
                    <Star className="w-4 h-4 fill-amber-400" />
                    <span>{member.rating}</span>
                    <span className="text-stone-400 font-normal">({member.reviewsCount})</span>
                  </div>
                </div>

                <div className="p-6">
                  <span className="text-amber-400 text-xs font-medium uppercase tracking-wider block mb-1">
                    {member.role}
                  </span>
                  <h3 className="text-xl font-serif font-bold text-stone-100 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-stone-400 text-sm leading-relaxed mb-6">
                    {member.bio}
                  </p>

                  <div className="space-y-2 mb-6">
                    <span className="text-xs text-stone-300 font-semibold uppercase tracking-wider block">Specialties:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {member.specialties.map((spec, i) => (
                        <span key={i} className="px-2.5 py-1 rounded-lg bg-stone-800 border border-stone-700 text-stone-300 text-xs font-medium">
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 border-t border-stone-800/80">
                <Link
                  href={`/booking?staffId=${member.id}`}
                  className="w-full py-3 rounded-xl gold-bg-gradient text-stone-950 text-xs font-bold shadow hover:opacity-90 transition flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" /> Book with {member.name.split(' ')[0]}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
