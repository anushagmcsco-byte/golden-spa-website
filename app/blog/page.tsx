'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Sparkles, Calendar, Clock, ArrowRight, X, User } from 'lucide-react';
import { useSpa } from '@/context/SpaContext';
import { BlogPost } from '@/types/spa';

export default function BlogPage() {
  const { blogs } = useSpa();
  const [activeBlog, setActiveBlog] = useState<BlogPost | null>(null);

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs sm:text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4 text-amber-400" />
            Golden Spa Wellness Journal
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold tracking-tight mb-6">
            Expert Insights & Tips
          </h1>
          <p className="text-stone-300 text-base sm:text-lg">
            Explore articles on Ayurvedic traditions, skincare secrets, and holistic stress relief practices for everyday wellbeing.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <div 
              key={blog.id}
              onClick={() => setActiveBlog(blog)}
              className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden shadow-xl hover:border-amber-500/50 transition duration-300 cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    referrerPolicy="no-referrer"
                    className="object-cover group-hover:scale-110 transition duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-stone-950/80 backdrop-blur-md text-amber-400 text-xs font-semibold border border-amber-500/30">
                    {blog.category}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-stone-400 mb-2">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3 text-amber-400" /> {blog.date}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-amber-400" /> {blog.readTime}</span>
                  </div>
                  <h3 className="text-xl font-serif font-bold text-stone-100 mb-3 group-hover:text-amber-400 transition line-clamp-2">
                    {blog.title}
                  </h3>
                  <p className="text-stone-400 text-sm line-clamp-3 leading-relaxed">
                    {blog.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 border-t border-stone-800/80 flex items-center justify-between">
                <span className="text-xs text-stone-300 font-medium flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-amber-400" /> {blog.author}
                </span>
                <span className="text-amber-400 text-xs font-semibold flex items-center gap-1 group-hover:translate-x-1 transition">
                  Read Article <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Read Article Modal */}
        {activeBlog && (
          <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-stone-900 border border-stone-800 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative animate-fadeIn">
              <button
                onClick={() => setActiveBlog(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-stone-800 text-stone-300 hover:text-amber-400 flex items-center justify-center transition z-10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-72 w-full">
                <Image src={activeBlog.image} alt={activeBlog.title} fill referrerPolicy="no-referrer" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/40 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-semibold border border-amber-500/30 mb-2 inline-block">
                    {activeBlog.category}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-100">
                    {activeBlog.title}
                  </h2>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex items-center justify-between text-xs text-stone-400 border-b border-stone-800 pb-4">
                  <span>Written by <strong className="text-stone-200">{activeBlog.author}</strong></span>
                  <span>{activeBlog.date} • {activeBlog.readTime}</span>
                </div>

                <div className="text-stone-300 text-sm sm:text-base leading-relaxed space-y-4 whitespace-pre-line">
                  {activeBlog.content}
                </div>

                <div className="pt-6 border-t border-stone-800 flex justify-end">
                  <button
                    onClick={() => setActiveBlog(null)}
                    className="px-6 py-2.5 rounded-xl gold-bg-gradient text-stone-950 font-semibold text-sm"
                  >
                    Close Article
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
