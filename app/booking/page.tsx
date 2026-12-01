'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Sparkles, 
  Calendar, 
  Clock, 
  User, 
  CheckCircle, 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  ShieldCheck, 
  Phone, 
  Mail,
  MapPin
} from 'lucide-react';
import { useSpa } from '@/context/SpaContext';

function BookingForm() {
  const searchParams = useSearchParams();
  const preSelectedServiceId = searchParams.get('serviceId');
  const preSelectedStaffId = searchParams.get('staffId');

  const { services, staff, addAppointment } = useSpa();

  const [step, setStep] = useState<number>(1);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(preSelectedServiceId || services[0]?.id || '');
  const [selectedStaffId, setSelectedStaffId] = useState<string>(preSelectedStaffId || 'any');
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState<string>('10:00 AM');
  
  const [customerName, setCustomerName] = useState<string>('');
  const [customerEmail, setCustomerEmail] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  const [confirmedAptId, setConfirmedAptId] = useState<string | null>(null);

  const selectedService = services.find(s => s.id === selectedServiceId) || services[0];
  const selectedStaff = staff.find(st => st.id === selectedStaffId);

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:30 AM', '01:00 PM', 
    '02:30 PM', '04:00 PM', '05:30 PM', '07:00 PM', '08:00 PM'
  ];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone) {
      alert('Please provide your name and phone number.');
      return;
    }

    const aptId = addAppointment({
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      staffId: selectedStaffId,
      staffName: selectedStaff ? selectedStaff.name : 'Any Available Expert',
      customerName,
      customerEmail: customerEmail || 'client@example.com',
      customerPhone,
      date,
      time,
      notes,
      totalPrice: selectedService.price
    });

    setConfirmedAptId(aptId);
    setStep(5); // Success step
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs sm:text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4 text-amber-400" />
            Golden Spa Dharwad Online Reservation
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight mb-4">
            Book Your Spa Appointment
          </h1>
          <p className="text-stone-400 text-sm sm:text-base">
            Secure your relaxing sanctuary experience in just a few simple steps.
          </p>
        </div>

        {/* Step Progress Bar */}
        {step <= 4 && (
          <div className="grid grid-cols-4 gap-2 mb-10">
            {[
              { num: 1, label: 'Service' },
              { num: 2, label: 'Therapist' },
              { num: 3, label: 'Date & Time' },
              { num: 4, label: 'Details' }
            ].map((s) => (
              <div key={s.num} className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm mb-2 transition ${
                  step === s.num
                    ? 'gold-bg-gradient text-stone-950 shadow-lg'
                    : step > s.num
                    ? 'bg-emerald-500/20 border border-emerald-500 text-emerald-400'
                    : 'bg-stone-900 border border-stone-800 text-stone-500'
                }`}>
                  {step > s.num ? <Check className="w-5 h-5" /> : s.num}
                </div>
                <span className={`text-xs font-medium hidden sm:block ${step === s.num ? 'text-amber-400' : 'text-stone-400'}`}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Wizard Container */}
        <div className="bg-stone-900 border border-stone-800 rounded-3xl p-6 sm:p-10 shadow-2xl">
          {/* STEP 1: Select Service */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="border-b border-stone-800 pb-4">
                <h2 className="text-xl font-serif font-bold text-stone-100">Step 1: Select Your Treatment</h2>
                <p className="text-xs text-stone-400">Choose from our signature massages, Ayurvedic rituals, and facials.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[500px] overflow-y-auto pr-2">
                {services.map((service) => {
                  const isSelected = selectedServiceId === service.id;
                  return (
                    <div
                      key={service.id}
                      onClick={() => setSelectedServiceId(service.id)}
                      className={`cursor-pointer rounded-2xl p-4 border transition flex items-center gap-4 ${
                        isSelected
                          ? 'bg-amber-500/10 border-amber-500 shadow-md'
                          : 'bg-stone-950/60 border-stone-800 hover:border-stone-700'
                      }`}
                    >
                      <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0">
                        <Image src={service.image} alt={service.name} fill referrerPolicy="no-referrer" className="object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-amber-400 text-[10px] font-semibold uppercase tracking-wider block">{service.category}</span>
                        <h3 className="font-serif font-bold text-stone-100 text-sm truncate">{service.name}</h3>
                        <div className="flex items-center gap-3 text-xs text-stone-400 mt-1">
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-amber-400" /> {service.duration}</span>
                          <span className="font-bold text-amber-400">₹{service.price}</span>
                        </div>
                      </div>
                      {isSelected && (
                        <div className="w-6 h-6 rounded-full gold-bg-gradient flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5 text-stone-950 font-bold" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-end pt-4 border-t border-stone-800">
                <button
                  onClick={() => setStep(2)}
                  className="px-8 py-3 rounded-xl gold-bg-gradient text-stone-950 font-bold text-sm shadow hover:opacity-95 transition flex items-center gap-2"
                >
                  Next: Choose Therapist <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Select Staff */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="border-b border-stone-800 pb-4">
                <h2 className="text-xl font-serif font-bold text-stone-100">Step 2: Select Preferred Therapist</h2>
                <p className="text-xs text-stone-400">Choose a specific master expert or let us assign the best available specialist.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Any Available option */}
                <div
                  onClick={() => setSelectedStaffId('any')}
                  className={`cursor-pointer rounded-2xl p-5 border text-center transition flex flex-col items-center justify-center ${
                    selectedStaffId === 'any'
                      ? 'bg-amber-500/10 border-amber-500 shadow-md'
                      : 'bg-stone-950/60 border-stone-800 hover:border-stone-700'
                  }`}
                >
                  <div className="w-16 h-16 rounded-full gold-bg-gradient flex items-center justify-center text-stone-950 font-bold text-lg mb-3 shadow">
                    ✨
                  </div>
                  <h3 className="font-serif font-bold text-stone-100 text-base mb-1">Any Available Expert</h3>
                  <p className="text-stone-400 text-xs">Assigned to the best available professional for your time slot.</p>
                </div>

                {staff.map((member) => {
                  const isSelected = selectedStaffId === member.id;
                  return (
                    <div
                      key={member.id}
                      onClick={() => setSelectedStaffId(member.id)}
                      className={`cursor-pointer rounded-2xl p-5 border transition flex flex-col items-center text-center ${
                        isSelected
                          ? 'bg-amber-500/10 border-amber-500 shadow-md'
                          : 'bg-stone-950/60 border-stone-800 hover:border-stone-700'
                      }`}
                    >
                      <div className="relative w-16 h-16 rounded-full overflow-hidden mb-3 border-2 border-amber-500/40">
                        <Image src={member.image} alt={member.name} fill referrerPolicy="no-referrer" className="object-cover" />
                      </div>
                      <h3 className="font-serif font-bold text-stone-100 text-base mb-0.5">{member.name}</h3>
                      <span className="text-amber-400 text-xs font-medium block mb-2">{member.role}</span>
                      <span className="text-[11px] text-stone-400 line-clamp-1">{member.specialties.join(', ')}</span>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-stone-800">
                <button
                  onClick={() => setStep(1)}
                  className="px-6 py-3 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-sm font-semibold transition flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="px-8 py-3 rounded-xl gold-bg-gradient text-stone-950 font-bold text-sm shadow hover:opacity-95 transition flex items-center gap-2"
                >
                  Next: Date & Time <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Date & Time */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="border-b border-stone-800 pb-4">
                <h2 className="text-xl font-serif font-bold text-stone-100">Step 3: Select Date & Time</h2>
                <p className="text-xs text-stone-400">Golden Spa Dharwad is open daily from 9:00 AM to 9:00 PM.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-stone-300 mb-2">Select Appointment Date</label>
                  <input
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-3 text-stone-100 text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-stone-300 mb-2">Available Time Slots</label>
                  <div className="grid grid-cols-3 gap-2.5">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTime(slot)}
                        className={`py-2.5 px-3 rounded-xl text-xs font-semibold transition ${
                          time === slot
                            ? 'gold-bg-gradient text-stone-950 shadow'
                            : 'bg-stone-950 border border-stone-800 text-stone-300 hover:border-amber-500/50'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-stone-800">
                <button
                  onClick={() => setStep(2)}
                  className="px-6 py-3 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-sm font-semibold transition flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <button
                  onClick={() => setStep(4)}
                  className="px-8 py-3 rounded-xl gold-bg-gradient text-stone-950 font-bold text-sm shadow hover:opacity-95 transition flex items-center gap-2"
                >
                  Next: Contact Details <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Customer Details & Confirmation */}
          {step === 4 && (
            <form onSubmit={handleBookingSubmit} className="space-y-6">
              <div className="border-b border-stone-800 pb-4">
                <h2 className="text-xl font-serif font-bold text-stone-100">Step 4: Contact Information & Summary</h2>
                <p className="text-xs text-stone-400">Please provide your details so we can confirm your appointment.</p>
              </div>

              {/* Booking Summary Box */}
              <div className="bg-stone-950/80 border border-amber-500/30 rounded-2xl p-5 space-y-3">
                <h3 className="text-sm font-serif font-bold text-amber-400 uppercase tracking-wider">Appointment Summary</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-stone-300">
                  <div><span className="text-stone-500">Service:</span> <strong className="text-stone-100">{selectedService.name}</strong> ({selectedService.duration})</div>
                  <div><span className="text-stone-500">Therapist:</span> <strong className="text-stone-100">{selectedStaff ? selectedStaff.name : 'Any Available Expert'}</strong></div>
                  <div><span className="text-stone-500">Date & Time:</span> <strong className="text-stone-100">{date} at {time}</strong></div>
                  <div><span className="text-stone-500">Total Price:</span> <strong className="text-amber-400 font-bold">₹{selectedService.price}</strong> (Pay at Spa)</div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Anand Kulkarni"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-stone-100 text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1.5">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 98801 23456"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-stone-100 text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-300 mb-1.5">Email Address</label>
                <input
                  type="email"
                  placeholder="e.g. anand@example.com"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-stone-100 text-sm focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-300 mb-1.5">Special Requests or Notes (Optional)</label>
                <textarea
                  rows={2}
                  placeholder="Any specific preferences, injuries or massage pressure notes..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-stone-100 text-sm focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-stone-800">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-6 py-3 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-sm font-semibold transition flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <button
                  type="submit"
                  className="px-8 py-3 rounded-xl gold-bg-gradient text-stone-950 font-bold text-sm shadow-lg hover:opacity-95 transition flex items-center gap-2"
                >
                  <CheckCircle className="w-4 h-4" /> Confirm & Book Appointment
                </button>
              </div>
            </form>
          )}

          {/* STEP 5: Success Confirmation */}
          {step === 5 && confirmedAptId && (
            <div className="text-center py-10 space-y-6">
              <div className="w-20 h-20 rounded-full gold-bg-gradient flex items-center justify-center mx-auto shadow-xl animate-bounce">
                <Sparkles className="w-10 h-10 text-stone-950" />
              </div>

              <div className="space-y-2">
                <span className="text-emerald-400 text-xs font-semibold uppercase tracking-wider block">Booking Successful!</span>
                <h2 className="text-3xl font-serif font-bold text-stone-100">Your Appointment is Confirmed</h2>
                <p className="text-stone-300 text-sm max-w-md mx-auto">
                  Thank you, <strong className="text-amber-400">{customerName}</strong>. We have saved your reservation in our system and sent a notification to our reception team in Dharwad.
                </p>
              </div>

              <div className="bg-stone-950 border border-amber-500/30 rounded-2xl p-6 max-w-md mx-auto text-left space-y-3">
                <div className="flex justify-between items-center border-b border-stone-800 pb-2">
                  <span className="text-xs text-stone-400">Appointment ID:</span>
                  <span className="text-amber-400 font-mono font-bold">{confirmedAptId}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-stone-400">Treatment:</span>
                  <span className="text-stone-100 font-semibold">{selectedService.name}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-stone-400">Therapist:</span>
                  <span className="text-stone-100">{selectedStaff ? selectedStaff.name : 'Any Available Expert'}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-stone-400">Date & Time:</span>
                  <span className="text-stone-100">{date} at {time}</span>
                </div>
                <div className="flex justify-between items-center text-xs pt-2 border-t border-stone-800">
                  <span className="text-stone-400">Amount Payable:</span>
                  <span className="text-amber-400 font-bold">₹{selectedService.price} (At Spa)</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Link
                  href="/"
                  className="w-full sm:w-auto px-8 py-3 rounded-xl gold-bg-gradient text-stone-950 font-bold text-sm shadow hover:opacity-95 transition"
                >
                  Return to Home
                </Link>
                <Link
                  href="/admin"
                  className="w-full sm:w-auto px-8 py-3 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-sm font-semibold transition border border-stone-700"
                >
                  View in Admin Dashboard
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-stone-950 text-stone-100 flex items-center justify-center">Loading booking wizard...</div>}>
      <BookingForm />
    </Suspense>
  );
}
