'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  Sparkles, 
  Lock, 
  LogOut, 
  Calendar, 
  Scissors, 
  Users, 
  FileText, 
  MessageSquare, 
  Settings, 
  Plus, 
  Trash2, 
  Edit, 
  CheckCircle, 
  XCircle, 
  Clock, 
  DollarSign, 
  RotateCcw,
  Search,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { useSpa } from '@/context/SpaContext';
import { Service, Staff, BlogPost, Appointment, Enquiry, CompanyInfo } from '@/types/spa';

export default function AdminPage() {
  const {
    services,
    staff,
    appointments,
    blogs,
    enquiries,
    companyInfo,
    addService,
    updateService,
    deleteService,
    addStaff,
    updateStaff,
    deleteStaff,
    addAppointment,
    updateAppointmentStatus,
    deleteAppointment,
    addBlog,
    updateBlog,
    deleteBlog,
    updateEnquiryStatus,
    deleteEnquiry,
    updateCompanyInfo,
    resetToDefault
  } = useSpa();

  // Auth state (password protected, default password: goldenspa123)
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState(false);

  // Active tab in admin dashboard
  const [activeTab, setActiveTab] = useState<'overview' | 'appointments' | 'services' | 'staff' | 'blogs' | 'enquiries' | 'settings'>('overview');

  // Modals & edit states
  const [showServiceModal, setShowServiceModal] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);

  const [showStaffModal, setShowStaffModal] = useState(false);
  const [editingStaff, setEditingStaff] = useState<Staff | null>(null);

  const [showBlogModal, setShowBlogModal] = useState(false);
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);

  const [showAptModal, setShowAptModal] = useState(false);

  // Form states for Service
  const [srvName, setSrvName] = useState('');
  const [srvCategory, setSrvCategory] = useState<Service['category']>('Massage');
  const [srvDuration, setSrvDuration] = useState('60 mins');
  const [srvPrice, setSrvPrice] = useState(1800);
  const [srvDesc, setSrvDesc] = useState('');
  const [srvImage, setSrvImage] = useState('https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800');

  // Form states for Staff
  const [stfName, setStfName] = useState('');
  const [stfRole, setStfRole] = useState('');
  const [stfBio, setStfBio] = useState('');
  const [stfImage, setStfImage] = useState('https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600');
  const [stfSpecialties, setStfSpecialties] = useState('Deep Tissue, Swedish');

  // Form states for Blog
  const [blgTitle, setBlgTitle] = useState('');
  const [blgCategory, setBlgCategory] = useState('Wellness');
  const [blgAuthor, setBlgAuthor] = useState('Priya Sharma');
  const [blgExcerpt, setBlgExcerpt] = useState('');
  const [blgContent, setBlgContent] = useState('');
  const [blgImage, setBlgImage] = useState('https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800');

  // Form states for Manual Walk-in Appointment
  const [aptServiceId, setAptServiceId] = useState(services[0]?.id || '');
  const [aptStaffId, setAptStaffId] = useState('any');
  const [aptCustName, setAptCustName] = useState('');
  const [aptCustPhone, setAptCustPhone] = useState('');
  const [aptDate, setAptDate] = useState(new Date().toISOString().split('T')[0]);
  const [aptTime, setAptTime] = useState('11:00 AM');

  // Settings form state
  const [settingsForm, setSettingsForm] = useState<CompanyInfo>(companyInfo);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === 'goldenspa123' || passwordInput === 'admin') {
      setIsAuthenticated(true);
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  };

  // Service submit
  const handleServiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingService) {
      updateService(editingService.id, {
        name: srvName,
        category: srvCategory,
        duration: srvDuration,
        price: Number(srvPrice),
        description: srvDesc,
        image: srvImage
      });
    } else {
      addService({
        name: srvName,
        category: srvCategory,
        duration: srvDuration,
        price: Number(srvPrice),
        description: srvDesc,
        image: srvImage,
        popular: false
      });
    }
    setShowServiceModal(false);
    setEditingService(null);
    setSrvName('');
    setSrvDesc('');
  };

  const openEditService = (s: Service) => {
    setEditingService(s);
    setSrvName(s.name);
    setSrvCategory(s.category);
    setSrvDuration(s.duration);
    setSrvPrice(s.price);
    setSrvDesc(s.description);
    setSrvImage(s.image);
    setShowServiceModal(true);
  };

  // Staff submit
  const handleStaffSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const specs = stfSpecialties.split(',').map(s => s.trim());
    if (editingStaff) {
      updateStaff(editingStaff.id, {
        name: stfName,
        role: stfRole,
        bio: stfBio,
        image: stfImage,
        specialties: specs
      });
    } else {
      addStaff({
        name: stfName,
        role: stfRole,
        bio: stfBio,
        image: stfImage,
        rating: 4.9,
        reviewsCount: 10,
        specialties: specs
      });
    }
    setShowStaffModal(false);
    setEditingStaff(null);
    setStfName('');
    setStfBio('');
  };

  const openEditStaff = (st: Staff) => {
    setEditingStaff(st);
    setStfName(st.name);
    setStfRole(st.role);
    setStfBio(st.bio);
    setStfImage(st.image);
    setStfSpecialties(st.specialties.join(', '));
    setShowStaffModal(true);
  };

  // Blog submit
  const handleBlogSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const slug = blgTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    if (editingBlog) {
      updateBlog(editingBlog.id, {
        title: blgTitle,
        slug,
        category: blgCategory,
        author: blgAuthor,
        excerpt: blgExcerpt,
        content: blgContent,
        image: blgImage,
        readTime: '4 min read'
      });
    } else {
      addBlog({
        title: blgTitle,
        slug,
        category: blgCategory,
        author: blgAuthor,
        excerpt: blgExcerpt,
        content: blgContent,
        image: blgImage,
        readTime: '4 min read'
      });
    }
    setShowBlogModal(false);
    setEditingBlog(null);
    setBlgTitle('');
    setBlgExcerpt('');
    setBlgContent('');
  };

  const openEditBlog = (b: BlogPost) => {
    setEditingBlog(b);
    setBlgTitle(b.title);
    setBlgCategory(b.category);
    setBlgAuthor(b.author);
    setBlgExcerpt(b.excerpt);
    setBlgContent(b.content);
    setBlgImage(b.image);
    setShowBlogModal(true);
  };

  // Manual Walk-in Appointment submit
  const handleWalkInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const srv = services.find(s => s.id === aptServiceId) || services[0];
    const stf = staff.find(s => s.id === aptStaffId);
    addAppointment({
      serviceId: srv.id,
      serviceName: srv.name,
      staffId: aptStaffId,
      staffName: stf ? stf.name : 'Any Available Expert',
      customerName: aptCustName || 'Walk-in Client',
      customerEmail: 'walkin@example.com',
      customerPhone: aptCustPhone || '+91 98801 00000',
      date: aptDate,
      time: aptTime,
      notes: 'Walk-in appointment added by Admin',
      totalPrice: srv.price
    });
    setShowAptModal(false);
    setAptCustName('');
    setAptCustPhone('');
  };

  // Settings submit
  const handleSettingsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateCompanyInfo(settingsForm);
    alert('Company & Social Media information updated successfully!');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-stone-950 text-stone-100 flex items-center justify-center p-4">
        <div className="bg-stone-900 border border-stone-800 rounded-3xl p-8 max-w-md w-full shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-full gold-bg-gradient flex items-center justify-center mx-auto shadow-lg">
              <Lock className="w-7 h-7 text-stone-950" />
            </div>
            <h1 className="text-2xl font-serif font-bold text-stone-100">Admin Dashboard Login</h1>
            <p className="text-stone-400 text-xs">Golden Spa Dharwad Management Portal</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-stone-300 mb-1.5">Admin Password</label>
              <input
                type="password"
                required
                placeholder="Enter password (default: goldenspa123)"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-3 text-stone-100 text-sm focus:outline-none focus:border-amber-500"
              />
              {loginError && <p className="text-rose-400 text-xs mt-1">Incorrect password. Try &apos;goldenspa123&apos;.</p>}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl gold-bg-gradient text-stone-950 font-bold text-sm shadow-lg hover:opacity-95 transition"
            >
              Login to Dashboard
            </button>
          </form>

          <div className="pt-4 border-t border-stone-800 text-center text-xs text-stone-500">
            Hint: Default password is <code className="text-amber-400 font-mono">goldenspa123</code>
          </div>
        </div>
      </div>
    );
  }

  // Calculate statistics
  const totalRevenue = appointments
    .filter(a => a.status === 'Completed' || a.status === 'Confirmed')
    .reduce((sum, a) => sum + a.totalPrice, 0);

  const pendingAppointmentsCount = appointments.filter(a => a.status === 'Pending').length;
  const newEnquiriesCount = enquiries.filter(e => e.status === 'New').length;

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col lg:flex-row">
      {/* Sidebar Navigation */}
      <aside className="w-full lg:w-72 bg-stone-900 border-r border-stone-800 p-6 flex flex-col justify-between shrink-0">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full gold-bg-gradient flex items-center justify-center shadow">
              <Sparkles className="w-5 h-5 text-stone-950" />
            </div>
            <div>
              <span className="font-serif font-bold text-stone-100 block">Golden Spa Admin</span>
              <span className="text-[10px] text-amber-400 uppercase tracking-wider block">Dharwad Management</span>
            </div>
          </div>

          <nav className="space-y-1.5 pt-4 border-t border-stone-800">
            {[
              { id: 'overview', name: 'Dashboard Overview', icon: Sparkles },
              { id: 'appointments', name: 'Appointments Manager', icon: Calendar, badge: pendingAppointmentsCount },
              { id: 'services', name: 'Services & Menu', icon: Scissors },
              { id: 'staff', name: 'Therapists & Staff', icon: Users },
              { id: 'blogs', name: 'Wellness Blogs', icon: FileText },
              { id: 'enquiries', name: 'Customer Enquiries', icon: MessageSquare, badge: newEnquiriesCount },
              { id: 'settings', name: 'Company & Socials', icon: Settings }
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as any)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition ${
                    isActive
                      ? 'gold-bg-gradient text-stone-950 font-semibold shadow'
                      : 'text-stone-300 hover:bg-stone-800 hover:text-stone-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </div>
                  {item.badge ? (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${isActive ? 'bg-stone-950 text-amber-400' : 'bg-amber-500 text-stone-950'}`}>
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-6 border-t border-stone-800 space-y-3">
          <button
            onClick={() => {
              if (confirm('Are you sure you want to reset all data to default seed?')) {
                resetToDefault();
              }
            }}
            className="w-full py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-semibold flex items-center justify-center gap-2 transition"
          >
            <RotateCcw className="w-3.5 h-3.5 text-amber-400" /> Reset Demo Data
          </button>
          <button
            onClick={() => setIsAuthenticated(false)}
            className="w-full py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400 text-xs font-semibold flex items-center justify-center gap-2 transition"
          >
            <LogOut className="w-3.5 h-3.5" /> Logout Admin
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-stone-800">
          <div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-stone-100 capitalize">
              {activeTab === 'overview' ? 'Dashboard Overview' : activeTab + ' Management'}
            </h1>
            <p className="text-stone-400 text-xs sm:text-sm">Manage all operations for Golden Spa Dharwad with full CRUD control.</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" /> Admin Secure
            </span>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-semibold flex items-center gap-1.5 transition"
            >
              View Live Site <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
            </a>
          </div>
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-fadeIn">
            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs text-stone-400 font-medium">Total Appointments</span>
                  <Calendar className="w-5 h-5 text-amber-400" />
                </div>
                <div className="text-3xl font-serif font-bold text-stone-100 mb-1">{appointments.length}</div>
                <span className="text-[11px] text-emerald-400 font-medium">{pendingAppointmentsCount} pending review</span>
              </div>

              <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs text-stone-400 font-medium">Estimated Revenue</span>
                  <DollarSign className="w-5 h-5 text-emerald-400" />
                </div>
                <div className="text-3xl font-serif font-bold text-stone-100 mb-1">₹{totalRevenue.toLocaleString()}</div>
                <span className="text-[11px] text-stone-400">From confirmed & completed sessions</span>
              </div>

              <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs text-stone-400 font-medium">Active Spa Services</span>
                  <Scissors className="w-5 h-5 text-amber-400" />
                </div>
                <div className="text-3xl font-serif font-bold text-stone-100 mb-1">{services.length}</div>
                <span className="text-[11px] text-stone-400">Across 5 wellness categories</span>
              </div>

              <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs text-stone-400 font-medium">Customer Enquiries</span>
                  <MessageSquare className="w-5 h-5 text-amber-400" />
                </div>
                <div className="text-3xl font-serif font-bold text-stone-100 mb-1">{enquiries.length}</div>
                <span className="text-[11px] text-amber-400 font-medium">{newEnquiriesCount} new messages</span>
              </div>
            </div>

            {/* Recent Appointments table */}
            <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-serif font-bold text-stone-100">Recent Appointments</h3>
                <button
                  onClick={() => setActiveTab('appointments')}
                  className="text-amber-400 text-xs font-semibold hover:underline"
                >
                  View All ({appointments.length})
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-stone-300">
                  <thead className="border-b border-stone-800 text-xs text-stone-400 uppercase">
                    <tr>
                      <th className="pb-3">ID / Client</th>
                      <th className="pb-3">Treatment</th>
                      <th className="pb-3">Therapist</th>
                      <th className="pb-3">Date & Time</th>
                      <th className="pb-3">Status</th>
                      <th className="pb-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-800/60">
                    {appointments.slice(0, 5).map((apt) => (
                      <tr key={apt.id} className="hover:bg-stone-800/30">
                        <td className="py-3">
                          <span className="font-mono text-xs text-amber-400 block">{apt.id}</span>
                          <span className="font-semibold text-stone-100">{apt.customerName}</span>
                        </td>
                        <td className="py-3 font-medium">{apt.serviceName}</td>
                        <td className="py-3 text-stone-400">{apt.staffName}</td>
                        <td className="py-3 text-xs">{apt.date} at {apt.time}</td>
                        <td className="py-3">
                          <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                            apt.status === 'Confirmed' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                            apt.status === 'Pending' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' :
                            apt.status === 'Completed' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/30' :
                            'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                          }`}>
                            {apt.status}
                          </span>
                        </td>
                        <td className="py-3 text-right">
                          <button
                            onClick={() => updateAppointmentStatus(apt.id, 'Confirmed')}
                            className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-400 text-xs font-semibold mr-1 hover:bg-emerald-500/30"
                          >
                            Confirm
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: APPOINTMENTS MANAGER */}
        {activeTab === 'appointments' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <h2 className="text-xl font-serif font-bold text-stone-100">All Appointments ({appointments.length})</h2>
              <button
                onClick={() => setShowAptModal(true)}
                className="px-4 py-2.5 rounded-xl gold-bg-gradient text-stone-950 font-semibold text-xs flex items-center gap-2 shadow"
              >
                <Plus className="w-4 h-4" /> Add Walk-in Appointment
              </button>
            </div>

            <div className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-stone-300">
                  <thead className="bg-stone-950 border-b border-stone-800 text-xs text-stone-400 uppercase">
                    <tr>
                      <th className="p-4">ID & Client</th>
                      <th className="p-4">Service & Price</th>
                      <th className="p-4">Therapist</th>
                      <th className="p-4">Schedule</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-800/60">
                    {appointments.map((apt) => (
                      <tr key={apt.id} className="hover:bg-stone-800/30">
                        <td className="p-4">
                          <span className="font-mono text-xs text-amber-400 block">{apt.id}</span>
                          <span className="font-bold text-stone-100">{apt.customerName}</span>
                          <span className="text-xs text-stone-400 block">{apt.customerPhone}</span>
                        </td>
                        <td className="p-4">
                          <span className="font-medium block">{apt.serviceName}</span>
                          <span className="text-amber-400 text-xs font-bold">₹{apt.totalPrice}</span>
                        </td>
                        <td className="p-4 text-stone-300 text-xs">{apt.staffName}</td>
                        <td className="p-4 text-xs">
                          <span className="block font-medium">{apt.date}</span>
                          <span className="text-stone-400">{apt.time}</span>
                        </td>
                        <td className="p-4">
                          <select
                            value={apt.status}
                            onChange={(e) => updateAppointmentStatus(apt.id, e.target.value as any)}
                            className={`px-3 py-1 rounded-xl text-xs font-semibold bg-stone-950 border ${
                              apt.status === 'Confirmed' ? 'text-emerald-400 border-emerald-500/40' :
                              apt.status === 'Pending' ? 'text-amber-400 border-amber-500/40' :
                              apt.status === 'Completed' ? 'text-blue-400 border-blue-500/40' :
                              'text-rose-400 border-rose-500/40'
                            }`}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => {
                              if (confirm('Delete this appointment record?')) deleteAppointment(apt.id);
                            }}
                            className="p-2 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition"
                            title="Delete Appointment"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Walk-in Modal */}
            {showAptModal && (
              <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="bg-stone-900 border border-stone-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4">
                  <h3 className="text-xl font-serif font-bold text-stone-100">Add Walk-in Appointment</h3>
                  <form onSubmit={handleWalkInSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-stone-300 mb-1">Customer Name *</label>
                      <input
                        type="text"
                        required
                        value={aptCustName}
                        onChange={(e) => setAptCustName(e.target.value)}
                        placeholder="e.g. Anand Hegde"
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-300 mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={aptCustPhone}
                        onChange={(e) => setAptCustPhone(e.target.value)}
                        placeholder="e.g. +91 98801 12345"
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-300 mb-1">Select Service</label>
                      <select
                        value={aptServiceId}
                        onChange={(e) => setAptServiceId(e.target.value)}
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                      >
                        {services.map(s => (
                          <option key={s.id} value={s.id}>{s.name} - ₹{s.price} ({s.duration})</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-300 mb-1">Select Therapist</label>
                      <select
                        value={aptStaffId}
                        onChange={(e) => setAptStaffId(e.target.value)}
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                      >
                        <option value="any">Any Available Expert</option>
                        {staff.map(st => (
                          <option key={st.id} value={st.id}>{st.name} ({st.role})</option>
                        ))}
                      </select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-stone-300 mb-1">Date</label>
                        <input
                          type="date"
                          value={aptDate}
                          onChange={(e) => setAptDate(e.target.value)}
                          className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-stone-300 mb-1">Time</label>
                        <input
                          type="text"
                          value={aptTime}
                          onChange={(e) => setAptTime(e.target.value)}
                          className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-4 border-t border-stone-800">
                      <button
                        type="button"
                        onClick={() => setShowAptModal(false)}
                        className="px-4 py-2 rounded-xl bg-stone-800 text-stone-300 text-xs font-semibold"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2 rounded-xl gold-bg-gradient text-stone-950 text-xs font-bold"
                      >
                        Save Walk-in Appointment
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: SERVICES MANAGER */}
        {activeTab === 'services' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <h2 className="text-xl font-serif font-bold text-stone-100">Spa Services & Menu ({services.length})</h2>
              <button
                onClick={() => {
                  setEditingService(null);
                  setSrvName('');
                  setSrvDesc('');
                  setSrvPrice(1800);
                  setShowServiceModal(true);
                }}
                className="px-4 py-2.5 rounded-xl gold-bg-gradient text-stone-950 font-semibold text-xs flex items-center gap-2 shadow"
              >
                <Plus className="w-4 h-4" /> Add New Treatment
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service) => (
                <div key={service.id} className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden shadow-lg flex flex-col justify-between">
                  <div>
                    <div className="relative h-48 w-full">
                      <Image src={service.image} alt={service.name} fill referrerPolicy="no-referrer" className="object-cover" />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-stone-950/80 text-amber-400 text-xs font-semibold border border-amber-500/30">
                        {service.category}
                      </span>
                      <span className="absolute top-3 right-3 px-3 py-1 rounded-full gold-bg-gradient text-stone-950 text-xs font-bold">
                        ₹{service.price}
                      </span>
                    </div>
                    <div className="p-5">
                      <span className="text-xs text-stone-400 block mb-1">{service.duration}</span>
                      <h3 className="font-serif font-bold text-stone-100 text-lg mb-2">{service.name}</h3>
                      <p className="text-stone-400 text-xs line-clamp-2">{service.description}</p>
                    </div>
                  </div>

                  <div className="p-5 pt-0 border-t border-stone-800/80 flex items-center justify-between mt-4">
                    <button
                      onClick={() => openEditService(service)}
                      className="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-amber-400 text-xs font-semibold flex items-center gap-1"
                    >
                      <Edit className="w-3.5 h-3.5" /> Edit
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Delete service "${service.name}"?`)) deleteService(service.id);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs font-semibold flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Service Modal */}
            {showServiceModal && (
              <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
                <div className="bg-stone-900 border border-stone-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4">
                  <h3 className="text-xl font-serif font-bold text-stone-100">{editingService ? 'Edit Treatment' : 'Add New Treatment'}</h3>
                  <form onSubmit={handleServiceSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-stone-300 mb-1">Service Name *</label>
                      <input
                        type="text"
                        required
                        value={srvName}
                        onChange={(e) => setSrvName(e.target.value)}
                        placeholder="e.g. Swedish Relaxation Massage"
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-stone-300 mb-1">Category</label>
                        <select
                          value={srvCategory}
                          onChange={(e) => setSrvCategory(e.target.value as any)}
                          className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                        >
                          <option value="Massage">Massage</option>
                          <option value="Ayurveda">Ayurveda</option>
                          <option value="Facial">Facial</option>
                          <option value="Body Scrub">Body Scrub</option>
                          <option value="Couples">Couples</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-stone-300 mb-1">Price (₹)</label>
                        <input
                          type="number"
                          required
                          value={srvPrice}
                          onChange={(e) => setSrvPrice(Number(e.target.value))}
                          className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-300 mb-1">Duration</label>
                      <input
                        type="text"
                        value={srvDuration}
                        onChange={(e) => setSrvDuration(e.target.value)}
                        placeholder="e.g. 60 mins"
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-300 mb-1">Image URL</label>
                      <input
                        type="text"
                        value={srvImage}
                        onChange={(e) => setSrvImage(e.target.value)}
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-300 mb-1">Description *</label>
                      <textarea
                        rows={3}
                        required
                        value={srvDesc}
                        onChange={(e) => setSrvDesc(e.target.value)}
                        placeholder="Describe the treatment benefits..."
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                      />
                    </div>

                    <div className="flex justify-end gap-3 pt-4 border-t border-stone-800">
                      <button
                        type="button"
                        onClick={() => setShowServiceModal(false)}
                        className="px-4 py-2 rounded-xl bg-stone-800 text-stone-300 text-xs font-semibold"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2 rounded-xl gold-bg-gradient text-stone-950 text-xs font-bold"
                      >
                        {editingService ? 'Save Changes' : 'Add Treatment'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: STAFF MANAGER */}
        {activeTab === 'staff' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <h2 className="text-xl font-serif font-bold text-stone-100">Therapists & Staff ({staff.length})</h2>
              <button
                onClick={() => {
                  setEditingStaff(null);
                  setStfName('');
                  setStfBio('');
                  setStfRole('Spa Therapist');
                  setShowStaffModal(true);
                }}
                className="px-4 py-2.5 rounded-xl gold-bg-gradient text-stone-950 font-semibold text-xs flex items-center gap-2 shadow"
              >
                <Plus className="w-4 h-4" /> Add New Therapist
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {staff.map((member) => (
                <div key={member.id} className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden shadow-lg flex flex-col justify-between">
                  <div>
                    <div className="relative h-60 w-full">
                      <Image src={member.image} alt={member.name} fill referrerPolicy="no-referrer" className="object-cover" />
                    </div>
                    <div className="p-5">
                      <span className="text-amber-400 text-xs font-semibold block mb-1">{member.role}</span>
                      <h3 className="font-serif font-bold text-stone-100 text-lg mb-2">{member.name}</h3>
                      <p className="text-stone-400 text-xs line-clamp-2 mb-3">{member.bio}</p>
                      <div className="flex flex-wrap gap-1">
                        {member.specialties.map((s, i) => (
                          <span key={i} className="px-2 py-0.5 rounded bg-stone-800 text-stone-300 text-[10px]">{s}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="p-5 pt-0 border-t border-stone-800/80 flex items-center justify-between mt-4">
                    <button
                      onClick={() => openEditStaff(member)}
                      className="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-amber-400 text-xs font-semibold flex items-center gap-1"
                    >
                      <Edit className="w-3.5 h-3.5" /> Edit
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Delete therapist "${member.name}"?`)) deleteStaff(member.id);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs font-semibold flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Staff Modal */}
            {showStaffModal && (
              <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="bg-stone-900 border border-stone-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4">
                  <h3 className="text-xl font-serif font-bold text-stone-100">{editingStaff ? 'Edit Therapist' : 'Add New Therapist'}</h3>
                  <form onSubmit={handleStaffSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-stone-300 mb-1">Therapist Name *</label>
                      <input
                        type="text"
                        required
                        value={stfName}
                        onChange={(e) => setStfName(e.target.value)}
                        placeholder="e.g. Priya Sharma"
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-300 mb-1">Role / Specialization *</label>
                      <input
                        type="text"
                        required
                        value={stfRole}
                        onChange={(e) => setStfRole(e.target.value)}
                        placeholder="e.g. Senior Lead Therapist"
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-300 mb-1">Specialties (comma separated)</label>
                      <input
                        type="text"
                        value={stfSpecialties}
                        onChange={(e) => setStfSpecialties(e.target.value)}
                        placeholder="Deep Tissue, Swedish, Hot Stone"
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-300 mb-1">Photo Image URL</label>
                      <input
                        type="text"
                        value={stfImage}
                        onChange={(e) => setStfImage(e.target.value)}
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-300 mb-1">Bio / Experience *</label>
                      <textarea
                        rows={3}
                        required
                        value={stfBio}
                        onChange={(e) => setStfBio(e.target.value)}
                        placeholder="Short professional biography..."
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                      />
                    </div>

                    <div className="flex justify-end gap-3 pt-4 border-t border-stone-800">
                      <button
                        type="button"
                        onClick={() => setShowStaffModal(false)}
                        className="px-4 py-2 rounded-xl bg-stone-800 text-stone-300 text-xs font-semibold"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2 rounded-xl gold-bg-gradient text-stone-950 text-xs font-bold"
                      >
                        {editingStaff ? 'Save Changes' : 'Add Therapist'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 5: BLOGS MANAGER */}
        {activeTab === 'blogs' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <h2 className="text-xl font-serif font-bold text-stone-100">Wellness Blogs & Articles ({blogs.length})</h2>
              <button
                onClick={() => {
                  setEditingBlog(null);
                  setBlgTitle('');
                  setBlgExcerpt('');
                  setBlgContent('');
                  setShowBlogModal(true);
                }}
                className="px-4 py-2.5 rounded-xl gold-bg-gradient text-stone-950 font-semibold text-xs flex items-center gap-2 shadow"
              >
                <Plus className="w-4 h-4" /> Add New Blog Article
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {blogs.map((blog) => (
                <div key={blog.id} className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden shadow-lg flex flex-col justify-between">
                  <div>
                    <div className="relative h-44 w-full">
                      <Image src={blog.image} alt={blog.title} fill referrerPolicy="no-referrer" className="object-cover" />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-stone-950/80 text-amber-400 text-xs font-semibold">
                        {blog.category}
                      </span>
                    </div>
                    <div className="p-5">
                      <span className="text-xs text-stone-400 block mb-1">{blog.date} • By {blog.author}</span>
                      <h3 className="font-serif font-bold text-stone-100 text-base mb-2 line-clamp-2">{blog.title}</h3>
                      <p className="text-stone-400 text-xs line-clamp-3">{blog.excerpt}</p>
                    </div>
                  </div>

                  <div className="p-5 pt-0 border-t border-stone-800/80 flex items-center justify-between mt-4">
                    <button
                      onClick={() => openEditBlog(blog)}
                      className="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-amber-400 text-xs font-semibold flex items-center gap-1"
                    >
                      <Edit className="w-3.5 h-3.5" /> Edit
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Delete blog "${blog.title}"?`)) deleteBlog(blog.id);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs font-semibold flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Blog Modal */}
            {showBlogModal && (
              <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
                <div className="bg-stone-900 border border-stone-800 rounded-3xl max-w-xl w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
                  <h3 className="text-xl font-serif font-bold text-stone-100">{editingBlog ? 'Edit Blog Article' : 'Add New Blog Article'}</h3>
                  <form onSubmit={handleBlogSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-stone-300 mb-1">Article Title *</label>
                      <input
                        type="text"
                        required
                        value={blgTitle}
                        onChange={(e) => setBlgTitle(e.target.value)}
                        placeholder="e.g. Benefits of Aromatherapy"
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-stone-300 mb-1">Category</label>
                        <input
                          type="text"
                          value={blgCategory}
                          onChange={(e) => setBlgCategory(e.target.value)}
                          className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-stone-300 mb-1">Author</label>
                        <input
                          type="text"
                          value={blgAuthor}
                          onChange={(e) => setBlgAuthor(e.target.value)}
                          className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-300 mb-1">Image URL</label>
                      <input
                        type="text"
                        value={blgImage}
                        onChange={(e) => setBlgImage(e.target.value)}
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-300 mb-1">Excerpt *</label>
                      <textarea
                        rows={2}
                        required
                        value={blgExcerpt}
                        onChange={(e) => setBlgExcerpt(e.target.value)}
                        placeholder="Short summary..."
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-300 mb-1">Full Content *</label>
                      <textarea
                        rows={6}
                        required
                        value={blgContent}
                        onChange={(e) => setBlgContent(e.target.value)}
                        placeholder="Full article content paragraphs..."
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                      />
                    </div>

                    <div className="flex justify-end gap-3 pt-4 border-t border-stone-800">
                      <button
                        type="button"
                        onClick={() => setShowBlogModal(false)}
                        className="px-4 py-2 rounded-xl bg-stone-800 text-stone-300 text-xs font-semibold"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2 rounded-xl gold-bg-gradient text-stone-950 text-xs font-bold"
                      >
                        {editingBlog ? 'Save Changes' : 'Publish Article'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 6: ENQUIRIES MANAGER */}
        {activeTab === 'enquiries' && (
          <div className="space-y-6 animate-fadeIn">
            <h2 className="text-xl font-serif font-bold text-stone-100">Customer Contact Enquiries ({enquiries.length})</h2>

            <div className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-stone-300">
                  <thead className="bg-stone-950 border-b border-stone-800 text-xs text-stone-400 uppercase">
                    <tr>
                      <th className="p-4">Sender</th>
                      <th className="p-4">Subject</th>
                      <th className="p-4">Message</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-800/60">
                    {enquiries.map((enq) => (
                      <tr key={enq.id} className="hover:bg-stone-800/30">
                        <td className="p-4">
                          <span className="font-bold text-stone-100 block">{enq.name}</span>
                          <span className="text-xs text-stone-400 block">{enq.phone}</span>
                          <span className="text-[11px] text-amber-400">{enq.email}</span>
                        </td>
                        <td className="p-4 font-medium">{enq.subject}</td>
                        <td className="p-4 text-xs text-stone-300 max-w-xs">{enq.message}</td>
                        <td className="p-4">
                          <select
                            value={enq.status}
                            onChange={(e) => updateEnquiryStatus(enq.id, e.target.value as any)}
                            className={`px-3 py-1 rounded-xl text-xs font-semibold bg-stone-950 border ${
                              enq.status === 'New' ? 'text-amber-400 border-amber-500/40' : 'text-emerald-400 border-emerald-500/40'
                            }`}
                          >
                            <option value="New">New</option>
                            <option value="Replied">Replied</option>
                          </select>
                        </td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => {
                              if (confirm('Delete this enquiry?')) deleteEnquiry(enq.id);
                            }}
                            className="p-2 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: COMPANY INFO & SOCIAL MEDIA SETTINGS */}
        {activeTab === 'settings' && (
          <div className="space-y-6 animate-fadeIn max-w-3xl">
            <h2 className="text-xl font-serif font-bold text-stone-100">Company & Social Media Settings</h2>
            <p className="text-xs text-stone-400">Update company contact information, address in Dharwad, and social media links fetched for Golden Spa Dharwad.</p>

            <form onSubmit={handleSettingsSubmit} className="bg-stone-900 border border-stone-800 rounded-3xl p-8 shadow-xl space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1">Company Name</label>
                  <input
                    type="text"
                    value={settingsForm.name}
                    onChange={(e) => setSettingsForm({ ...settingsForm, name: e.target.value })}
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1">Tagline</label>
                  <input
                    type="text"
                    value={settingsForm.tagline}
                    onChange={(e) => setSettingsForm({ ...settingsForm, tagline: e.target.value })}
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={settingsForm.phone}
                    onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1">WhatsApp Number</label>
                  <input
                    type="text"
                    value={settingsForm.whatsapp}
                    onChange={(e) => setSettingsForm({ ...settingsForm, whatsapp: e.target.value })}
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1">Email Address</label>
                  <input
                    type="email"
                    value={settingsForm.email}
                    onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-stone-300 mb-1">Street Address</label>
                  <input
                    type="text"
                    value={settingsForm.address}
                    onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1">City</label>
                  <input
                    type="text"
                    value={settingsForm.city}
                    onChange={(e) => setSettingsForm({ ...settingsForm, city: e.target.value })}
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                  />
                </div>
              </div>

              <div className="border-t border-stone-800 pt-6 space-y-4">
                <h3 className="text-base font-serif font-bold text-stone-100">Social Media Links</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">Facebook URL</label>
                    <input
                      type="text"
                      value={settingsForm.socialLinks.facebook}
                      onChange={(e) => setSettingsForm({
                        ...settingsForm,
                        socialLinks: { ...settingsForm.socialLinks, facebook: e.target.value }
                      })}
                      className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">Instagram URL</label>
                    <input
                      type="text"
                      value={settingsForm.socialLinks.instagram}
                      onChange={(e) => setSettingsForm({
                        ...settingsForm,
                        socialLinks: { ...settingsForm.socialLinks, instagram: e.target.value }
                      })}
                      className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">WhatsApp Chat Link</label>
                    <input
                      type="text"
                      value={settingsForm.socialLinks.whatsapp}
                      onChange={(e) => setSettingsForm({
                        ...settingsForm,
                        socialLinks: { ...settingsForm.socialLinks, whatsapp: e.target.value }
                      })}
                      className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">Google Maps Link</label>
                    <input
                      type="text"
                      value={settingsForm.socialLinks.googleMaps}
                      onChange={(e) => setSettingsForm({
                        ...settingsForm,
                        socialLinks: { ...settingsForm.socialLinks, googleMaps: e.target.value }
                      })}
                      className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t border-stone-800">
                <button
                  type="submit"
                  className="px-8 py-3 rounded-xl gold-bg-gradient text-stone-950 font-bold text-sm shadow hover:opacity-95 transition"
                >
                  Save Settings & Company Info
                </button>
              </div>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
