'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Sparkles, 
  Calendar, 
  Star, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  ArrowRight, 
  Heart, 
  CheckCircle,
  Phone,
  Flame
} from 'lucide-react';
import { useSpa } from '@/context/SpaContext';

export default function HomePage() {
  const { services, staff, blogs, companyInfo } = useSpa();

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1920"
            alt="Luxury Spa Ambiance"
            fill
            priority
            referrerPolicy="no-referrer"
            className="object-cover object-center opacity-35 scale-105 animate-pulse duration-[10000ms]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/70 to-stone-950/40" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs sm:text-sm font-medium mb-6 backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
            Welcome to {companyInfo.name} • Dharwad&apos;s Premier Wellness Sanctuary
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold tracking-tight mb-6 leading-tight">
            Awaken Your Senses, <br />
            <span className="gold-gradient">Restore Your Inner Balance</span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-stone-300 mb-10 leading-relaxed">
            Immerse yourself in deeply therapeutic massages, authentic Kerala Ayurvedic treatments, and 24K gold facial glows designed to melt away stress and rejuvenate body and soul.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/booking"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl gold-bg-gradient text-stone-950 font-bold text-base shadow-lg shadow-amber-900/40 hover:opacity-95 transition transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              Book Appointment Now
            </Link>
            <Link
              href="/services"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-stone-900/80 hover:bg-stone-800 border border-stone-700 text-stone-200 font-semibold text-base transition flex items-center justify-center gap-2"
            >
              Explore Spa Menu
              <ArrowRight className="w-4 h-4 text-amber-400" />
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t border-stone-800/80 text-stone-400 text-sm">
            <div className="flex items-center justify-center gap-2">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span>4.9 Star Google Rating</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>100% Organic Herbal Oils</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Clock className="w-4 h-4 text-amber-400" />
              <span>Open Daily till 9 PM</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <MapPin className="w-4 h-4 text-amber-400" />
              <span>Jubilee Circle, Dharwad</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services Section */}
      <section className="py-20 bg-stone-900/50 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-amber-400 text-xs uppercase tracking-widest font-semibold block mb-2">
              Signature Treatments
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100">
              Curated for Deep Relaxation
            </h2>
            <div className="w-20 h-1 gold-bg-gradient mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.slice(0, 6).map((service) => (
              <div 
                key={service.id}
                className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden shadow-xl hover:border-amber-500/50 transition duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-56 w-full overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.name}
                      fill
                      referrerPolicy="no-referrer"
                      className="object-cover group-hover:scale-110 transition duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-stone-950/80 backdrop-blur-md text-amber-400 text-xs font-semibold border border-amber-500/30">
                      {service.category}
                    </span>
                    <span className="absolute top-4 right-4 px-3 py-1 rounded-full gold-bg-gradient text-stone-950 text-xs font-bold shadow">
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
                    <p className="text-stone-400 text-sm line-clamp-2">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 border-t border-stone-800/60 flex items-center justify-between">
                  <span className="text-xs text-stone-500 flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500" /> Professional Therapist
                  </span>
                  <Link
                    href={`/booking?serviceId=${service.id}`}
                    className="px-4 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-semibold transition"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-100 font-semibold text-sm transition border border-stone-700"
            >
              View Complete Spa Menu ({services.length} Treatments)
              <ArrowRight className="w-4 h-4 text-amber-400" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-stone-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-amber-400 text-xs uppercase tracking-widest font-semibold block">
                The Golden Spa Experience
              </span>
              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100 leading-tight">
                Why Dharwad Chooses Us for Ultimate Wellness
              </h2>
              <p className="text-stone-300 text-base leading-relaxed">
                At Golden Spa Dharwad, we believe that true wellness encompasses body, mind, and spirit. Our therapists are extensively certified in classical Ayurveda, Balinese, and Swedish techniques using 100% natural organic oils.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl gold-bg-gradient flex items-center justify-center shrink-0 shadow">
                    <ShieldCheck className="w-5 h-5 text-stone-950" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-100">Certified Expert Therapists</h3>
                    <p className="text-sm text-stone-400">Years of specialized training in pressure points and herbal healing.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl gold-bg-gradient flex items-center justify-center shrink-0 shadow">
                    <Sparkles className="w-5 h-5 text-stone-950" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-100">Luxurious & Hygienic Ambiance</h3>
                    <p className="text-sm text-stone-400">Pristine private rooms, soothing acoustic music, and calming aromatics.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl gold-bg-gradient flex items-center justify-center shrink-0 shadow">
                    <Heart className="w-5 h-5 text-stone-950" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-100">Customized Wellness Packages</h3>
                    <p className="text-sm text-stone-400">Tailored sessions designed specifically for stress relief and pain management.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative h-[450px] sm:h-[550px] rounded-3xl overflow-hidden shadow-2xl border border-stone-800">
              <Image
                src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=1000"
                alt="Ayurvedic Spa Treatment"
                fill
                referrerPolicy="no-referrer"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-stone-900/90 backdrop-blur-md border border-stone-800">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {staff.slice(0, 3).map((st) => (
                      <div key={st.id} className="relative w-10 h-10 rounded-full border-2 border-stone-900 overflow-hidden">
                        <Image src={st.image} alt={st.name} fill referrerPolicy="no-referrer" className="object-cover" />
                      </div>
                    ))}
                  </div>
                  <div>
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-xs text-stone-300 font-medium">Trusted by 2,000+ happy clients across Dharwad</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Expert Therapists */}
      <section className="py-20 bg-stone-900/40 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between mb-14">
            <div>
              <span className="text-amber-400 text-xs uppercase tracking-widest font-semibold block mb-2">
                Professional Care
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100">
                Meet Our Expert Therapists
              </h2>
            </div>
            <Link
              href="/staff"
              className="mt-4 md:mt-0 px-6 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-sm font-semibold transition border border-stone-700 flex items-center gap-2"
            >
              View All Therapists
              <ArrowRight className="w-4 h-4 text-amber-400" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {staff.map((member) => (
              <div 
                key={member.id}
                className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden shadow-lg hover:border-amber-500/50 transition duration-300 group"
              >
                <div className="relative h-72 w-full overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    referrerPolicy="no-referrer"
                    className="object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent" />
                  <div className="absolute top-4 right-4 bg-stone-950/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-amber-500/30 flex items-center gap-1 text-amber-400 text-xs font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{member.rating}</span>
                  </div>
                </div>

                <div className="p-6">
                  <span className="text-amber-400 text-xs font-medium uppercase tracking-wider block mb-1">
                    {member.role}
                  </span>
                  <h3 className="text-lg font-serif font-bold text-stone-100 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-stone-400 text-xs line-clamp-2 mb-4">
                    {member.bio}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {member.specialties.map((spec, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-stone-800 text-stone-300 text-[11px] font-medium">
                        {spec}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/booking?staffId=${member.id}`}
                    className="w-full py-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-semibold text-center block transition"
                  >
                    Book with {member.name.split(' ')[0]}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Wellness Blog Posts */}
      <section className="py-20 bg-stone-950 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between mb-14">
            <div>
              <span className="text-amber-400 text-xs uppercase tracking-widest font-semibold block mb-2">
                Expert Insights
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100">
                Wellness Wisdom & Blogs
              </h2>
            </div>
            <Link
              href="/blog"
              className="mt-4 md:mt-0 px-6 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-sm font-semibold transition border border-stone-700 flex items-center gap-2"
            >
              Read All Articles
              <ArrowRight className="w-4 h-4 text-amber-400" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <div 
                key={blog.id}
                className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden shadow-lg hover:border-amber-500/50 transition duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={blog.image}
                      alt={blog.title}
                      fill
                      referrerPolicy="no-referrer"
                      className="object-cover group-hover:scale-105 transition duration-500"
                    />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-stone-950/80 backdrop-blur-md text-amber-400 text-xs font-semibold border border-amber-500/30">
                      {blog.category}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-3 text-xs text-stone-400 mb-2">
                      <span>{blog.date}</span>
                      <span>•</span>
                      <span>{blog.readTime}</span>
                    </div>
                    <h3 className="text-lg font-serif font-bold text-stone-100 mb-2 line-clamp-2">
                      {blog.title}
                    </h3>
                    <p className="text-stone-400 text-sm line-clamp-3">
                      {blog.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 border-t border-stone-800/60 flex items-center justify-between">
                  <span className="text-xs text-stone-400 font-medium">By {blog.author}</span>
                  <Link
                    href={`/blog`}
                    className="text-amber-400 text-xs font-semibold hover:underline flex items-center gap-1"
                  >
                    Read More <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="py-20 bg-gradient-to-r from-amber-950/60 via-stone-900 to-amber-950/60 border-t border-amber-500/20 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-amber-400 text-xs uppercase tracking-widest font-semibold block mb-3">
            Ready for Total Rejuvenation?
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-100 mb-6">
            Book Your Spa Sanctuary Experience Today
          </h2>
          <p className="text-stone-300 text-base sm:text-lg mb-8 max-w-2xl mx-auto">
            Visit Golden Spa Dharwad near Jubilee Circle or schedule your appointment online for instant confirmation.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/booking"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl gold-bg-gradient text-stone-950 font-bold text-base shadow-lg hover:opacity-95 transition flex items-center justify-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              Book Appointment Now
            </Link>
            <a
              href={`tel:${companyInfo.phone}`}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-100 font-semibold text-base transition flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5 text-amber-400" />
              Call {companyInfo.phone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
