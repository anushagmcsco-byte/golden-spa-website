'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Service, Staff, Appointment, BlogPost, Enquiry, CompanyInfo } from '@/types/spa';
import { 
  initialServices, 
  initialStaff, 
  initialAppointments, 
  initialBlogs, 
  initialEnquiries, 
  initialCompanyInfo 
} from '@/lib/default-data';

interface SpaContextType {
  services: Service[];
  staff: Staff[];
  appointments: Appointment[];
  blogs: BlogPost[];
  enquiries: Enquiry[];
  companyInfo: CompanyInfo;
  
  // Service CRUD
  addService: (service: Omit<Service, 'id'>) => void;
  updateService: (id: string, service: Partial<Service>) => void;
  deleteService: (id: string) => void;

  // Staff CRUD
  addStaff: (staff: Omit<Staff, 'id'>) => void;
  updateStaff: (id: string, staff: Partial<Staff>) => void;
  deleteStaff: (id: string) => void;

  // Appointment CRUD & Actions
  addAppointment: (appointment: Omit<Appointment, 'id' | 'createdAt' | 'status'> & { status?: Appointment['status'] }) => string;
  updateAppointmentStatus: (id: string, status: Appointment['status']) => void;
  deleteAppointment: (id: string) => void;

  // Blog CRUD
  addBlog: (blog: Omit<BlogPost, 'id' | 'date'>) => void;
  updateBlog: (id: string, blog: Partial<BlogPost>) => void;
  deleteBlog: (id: string) => void;

  // Enquiry CRUD
  addEnquiry: (enquiry: Omit<Enquiry, 'id' | 'createdAt' | 'status'>) => void;
  updateEnquiryStatus: (id: string, status: Enquiry['status']) => void;
  deleteEnquiry: (id: string) => void;

  // Company Info update
  updateCompanyInfo: (info: Partial<CompanyInfo>) => void;
  
  // Reset demo data
  resetToDefault: () => void;
}

const SpaContext = createContext<SpaContextType | undefined>(undefined);

export function SpaProvider({ children }: { children: React.ReactNode }) {
  const [services, setServices] = useState<Service[]>(() => {
    if (typeof window === 'undefined') return initialServices;
    try {
      const stored = localStorage.getItem('gs_services');
      return stored ? JSON.parse(stored) : initialServices;
    } catch {
      return initialServices;
    }
  });

  const [staff, setStaff] = useState<Staff[]>(() => {
    if (typeof window === 'undefined') return initialStaff;
    try {
      const stored = localStorage.getItem('gs_staff');
      return stored ? JSON.parse(stored) : initialStaff;
    } catch {
      return initialStaff;
    }
  });

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    if (typeof window === 'undefined') return initialAppointments;
    try {
      const stored = localStorage.getItem('gs_appointments');
      return stored ? JSON.parse(stored) : initialAppointments;
    } catch {
      return initialAppointments;
    }
  });

  const [blogs, setBlogs] = useState<BlogPost[]>(() => {
    if (typeof window === 'undefined') return initialBlogs;
    try {
      const stored = localStorage.getItem('gs_blogs');
      return stored ? JSON.parse(stored) : initialBlogs;
    } catch {
      return initialBlogs;
    }
  });

  const [enquiries, setEnquiries] = useState<Enquiry[]>(() => {
    if (typeof window === 'undefined') return initialEnquiries;
    try {
      const stored = localStorage.getItem('gs_enquiries');
      return stored ? JSON.parse(stored) : initialEnquiries;
    } catch {
      return initialEnquiries;
    }
  });

  const [companyInfo, setCompanyInfo] = useState<CompanyInfo>(() => {
    if (typeof window === 'undefined') return initialCompanyInfo;
    try {
      const stored = localStorage.getItem('gs_company');
      return stored ? JSON.parse(stored) : initialCompanyInfo;
    } catch {
      return initialCompanyInfo;
    }
  });

  // Save to localStorage whenever state changes
  useEffect(() => {
    try {
      localStorage.setItem('gs_services', JSON.stringify(services));
      localStorage.setItem('gs_staff', JSON.stringify(staff));
      localStorage.setItem('gs_appointments', JSON.stringify(appointments));
      localStorage.setItem('gs_blogs', JSON.stringify(blogs));
      localStorage.setItem('gs_enquiries', JSON.stringify(enquiries));
      localStorage.setItem('gs_company', JSON.stringify(companyInfo));
    } catch (e) {
      console.error('Failed to save data to localStorage', e);
    }
  }, [services, staff, appointments, blogs, enquiries, companyInfo]);

  // Service CRUD
  const addService = (newSrv: Omit<Service, 'id'>) => {
    const id = 'srv-' + Date.now();
    setServices(prev => [{ ...newSrv, id }, ...prev]);
  };
  const updateService = (id: string, data: Partial<Service>) => {
    setServices(prev => prev.map(s => s.id === id ? { ...s, ...data } : s));
  };
  const deleteService = (id: string) => {
    setServices(prev => prev.filter(s => s.id !== id));
  };

  // Staff CRUD
  const addStaff = (newStf: Omit<Staff, 'id'>) => {
    const id = 'stf-' + Date.now();
    setStaff(prev => [{ ...newStf, id }, ...prev]);
  };
  const updateStaff = (id: string, data: Partial<Staff>) => {
    setStaff(prev => prev.map(s => s.id === id ? { ...s, ...data } : s));
  };
  const deleteStaff = (id: string) => {
    setStaff(prev => prev.filter(s => s.id !== id));
  };

  // Appointments
  const addAppointment = (apt: Omit<Appointment, 'id' | 'createdAt' | 'status'> & { status?: Appointment['status'] }): string => {
    const id = 'apt-' + Math.floor(1000 + Math.random() * 9000);
    const now = new Date();
    const createdAt = now.toLocaleDateString() + ' ' + now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newApt: Appointment = { ...apt, id, createdAt, status: apt.status || 'Pending' };
    setAppointments(prev => [newApt, ...prev]);
    return id;
  };
  const updateAppointmentStatus = (id: string, status: Appointment['status']) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
  };
  const deleteAppointment = (id: string) => {
    setAppointments(prev => prev.filter(a => a.id !== id));
  };

  // Blogs
  const addBlog = (blog: Omit<BlogPost, 'id' | 'date'>) => {
    const id = 'blg-' + Date.now();
    const date = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const newBlog: BlogPost = { ...blog, id, date };
    setBlogs(prev => [newBlog, ...prev]);
  };
  const updateBlog = (id: string, data: Partial<BlogPost>) => {
    setBlogs(prev => prev.map(b => b.id === id ? { ...b, ...data } : b));
  };
  const deleteBlog = (id: string) => {
    setBlogs(prev => prev.filter(b => b.id !== id));
  };

  // Enquiries
  const addEnquiry = (enq: Omit<Enquiry, 'id' | 'createdAt' | 'status'>) => {
    const id = 'enq-' + Date.now();
    const now = new Date();
    const createdAt = now.toLocaleDateString() + ' ' + now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newEnq: Enquiry = { ...enq, id, createdAt, status: 'New' };
    setEnquiries(prev => [newEnq, ...prev]);
  };
  const updateEnquiryStatus = (id: string, status: Enquiry['status']) => {
    setEnquiries(prev => prev.map(e => e.id === id ? { ...e, status } : e));
  };
  const deleteEnquiry = (id: string) => {
    setEnquiries(prev => prev.filter(e => e.id !== id));
  };

  // Company info
  const updateCompanyInfo = (info: Partial<CompanyInfo>) => {
    setCompanyInfo(prev => ({ ...prev, ...info }));
  };

  const resetToDefault = () => {
    setServices(initialServices);
    setStaff(initialStaff);
    setAppointments(initialAppointments);
    setBlogs(initialBlogs);
    setEnquiries(initialEnquiries);
    setCompanyInfo(initialCompanyInfo);
    localStorage.clear();
  };

  return (
    <SpaContext.Provider value={{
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
      addEnquiry,
      updateEnquiryStatus,
      deleteEnquiry,
      updateCompanyInfo,
      resetToDefault
    }}>
      {children}
    </SpaContext.Provider>
  );
}

export function useSpa() {
  const context = useContext(SpaContext);
  if (!context) {
    throw new Error('useSpa must be used within a SpaProvider');
  }
  return context;
}
