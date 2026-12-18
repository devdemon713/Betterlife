import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../shared/Navbar';
import Footer from '../shared/Footer';

const BG = () => (
  <div className="fixed inset-0 pointer-events-none -z-10">
    <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full opacity-40"></div>
    <div className="absolute bottom-0 -right-24 w-[500px] h-[500px] bg-emerald-500/10 blur-[120px] rounded-full opacity-40"></div>
    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-50 contrast-150"></div>
  </div>
);

export function AboutPage() {
  const offerItems = [
    'Role-based dashboards for all users',
    'Secure appointment lifecycle',
    'Appointment-linked digital medical records',
    'Integrated staff management',
    'React frontend with a Spring Boot backend',
  ];

  const values = [
    {
      title: 'Trust & Security',
      desc: 'JWT-based authentication and role-based access control help protect patient data.',
      icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
      color: 'text-blue-400',
    },
    {
      title: 'Efficiency',
      desc: 'Doctor availability helps guide appointment booking and schedule management.',
      icon: 'M13 10V3L4 14h7v7l9-11h-7z',
      color: 'text-emerald-400',
    },
    {
      title: 'Modern Tech',
      desc: 'A React frontend and Java Spring Boot backend support the clinical workflows.',
      icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
      color: 'text-purple-400',
    },
  ];

  return (
    <div className="bg-[#0a0f1d] min-h-screen flex flex-col overflow-x-hidden">
      <Navbar />
      <BG />
      <section className="relative pt-8 pb-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-blue-500/30 bg-blue-500/10 backdrop-blur-md">
            <span className="text-blue-400 text-sm font-bold tracking-widest uppercase italic">✦ Discover Our Vision</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mb-6 text-white tracking-tight">
            About <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">BetterLife</span>
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-slate-400 leading-relaxed">
            We are a mission-driven team dedicated to bridging the gap between clinical excellence and digital efficiency through high-performance technology.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10">
        <div className="p-6 sm:p-8 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-md shadow-xl">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400 text-sm">01</span>
            Our Mission
          </h2>
          <p className="text-slate-400 mb-6 leading-relaxed">Our mission is to provide hospitals and clinics with a reliable, secure, and easy-to-use system that enhances efficiency and ensures better patient outcomes.</p>
          <p className="text-slate-400 leading-relaxed">BetterLife focuses on automation, role-based access, and secure data handling to ensure smooth healthcare operations in an increasingly digital world.</p>
        </div>
        <div className="p-6 sm:p-8 rounded-[2.5rem] bg-gradient-to-br from-blue-600/10 to-emerald-500/10 border border-white/10 backdrop-blur-md shadow-xl">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400 text-sm">02</span>
            What We Offer
          </h2>
          <ul className="space-y-4">
            {offerItems.map(item => (
              <li key={item} className="flex items-center gap-3 text-slate-300">
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <svg className="w-3 h-3 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12 sm:py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-4">Why BetterLife?</h2>
            <div className="h-1.5 w-24 bg-gradient-to-r from-blue-600 to-emerald-500 rounded-full mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map(v => (
              <div key={v.title} className="group p-6 sm:p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-all backdrop-blur-sm shadow-xl hover:-translate-y-2">
                <div className={`w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${v.color}`}>
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={v.icon} />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{v.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export function ServicesPage() {
  const services = [
    { title: 'Appointment Management', desc: 'Patients can book appointments easily while doctors manage their schedules with real-time updates.', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z', color: 'text-blue-400', bg: 'bg-blue-500/20', border: 'hover:border-blue-500/50' },
    { title: 'Role-Based Dashboards', desc: 'Separate dashboards for administrators, doctors, and patients support role-specific workflows.', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z', color: 'text-emerald-400', bg: 'bg-emerald-500/20', border: 'hover:border-emerald-500/50' },
    { title: 'Patient Management', desc: 'Administrators can add, deactivate, and restore patient accounts.', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01', color: 'text-purple-400', bg: 'bg-purple-500/20', border: 'hover:border-purple-500/50' },
    { title: 'Doctor Management', desc: 'Comprehensive tools to manage medical staff, credentials, and availability without data loss.', icon: 'M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z', color: 'text-cyan-400', bg: 'bg-cyan-500/20', border: 'hover:border-cyan-500/50' },
    { title: 'Medical Records', desc: 'Secure EMR storage linked directly to appointments, facilitating fast and accurate clinical decisions.', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z', color: 'text-rose-400', bg: 'bg-rose-500/20', border: 'hover:border-rose-500/50' },
    { title: 'Secure Authentication', desc: 'Advanced JWT encryption and protected routes ensure that sensitive medical data stays private.', icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z', color: 'text-amber-400', bg: 'bg-amber-500/20', border: 'hover:border-amber-500/50' },
  ];

  return (
    <div className="bg-[#0a0f1d] min-h-screen flex flex-col overflow-x-hidden">
      <Navbar />
      <BG />
      <section className="relative pt-8 pb-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mb-6 text-white tracking-tight">
            Our <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">Services</span>
          </h1>
          <p className="text-lg max-w-3xl mx-auto text-slate-400 leading-relaxed">Everything you need to run a modern, efficient medical practice.</p>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {services.map(s => (
          <div key={s.title} className={`group p-6 sm:p-8 rounded-3xl bg-white/5 border border-white/10 ${s.border} transition-all hover:-translate-y-2 backdrop-blur-sm shadow-xl`}>
            <div className={`w-14 h-14 ${s.bg} rounded-2xl flex items-center justify-center mb-6 ${s.color} group-hover:scale-110 transition-transform`}>
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={s.icon} />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-4 text-white">{s.title}</h3>
            <p className="text-slate-400 leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </section>

      <section className="relative py-10 px-4 sm:px-6 flex-shrink-0">
        <div className="max-w-5xl mx-auto">
          <div className="p-7 sm:p-12 md:p-20 rounded-[2rem] sm:rounded-[3rem] bg-gradient-to-br from-blue-600 to-blue-800 shadow-2xl relative overflow-hidden text-center border border-white/10">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
              </svg>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-black mb-6 text-white">Ready to Upgrade Your Care?</h2>
            <p className="text-blue-100 mb-10 text-lg max-w-2xl mx-auto font-medium">
              Bring appointment scheduling and clinical records together in one portal.
            </p>
            <Link
              to="/contact"
              className="inline-flex w-full sm:w-auto justify-center bg-white text-blue-700 px-6 sm:px-10 py-4 rounded-2xl font-bold text-base sm:text-lg hover:bg-blue-50 transition-all hover:scale-105 active:scale-95 shadow-xl"
            >
              Contact Sales Team
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export function ContactPage() {
  const [contact, setContact] = useState({ name: '', email: '', message: '' });
  const contactDetails = [
    { label: 'Address', value: '123 Medical Avenue, Health City, India', icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z' },
    { label: 'Phone', value: '+91 98765 43210', icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z' },
    { label: 'Email', value: 'support@betterlife.com', icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
  ];

  const submitContact = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Website inquiry from ${contact.name}`);
    const body = encodeURIComponent(`Name: ${contact.name}\nEmail: ${contact.email}\n\n${contact.message}`);
    window.location.href = `mailto:support@betterlife.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="bg-[#0a0f1d] min-h-screen flex flex-col overflow-x-hidden">
      <Navbar />
      <BG />
      <section className="relative pt-8 pb-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mb-6 text-white tracking-tight">
            Get in <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">Touch</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">Have questions about our ecosystem? Our specialized medical-tech support team is ready to assist you.</p>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-start flex-grow">
        <div className="space-y-6">
          <div className="p-6 sm:p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md shadow-xl">
            <h2 className="text-2xl font-bold text-white mb-4">Contact Information</h2>
            <p className="text-slate-400 mb-8 leading-relaxed">We empower healthcare providers with the tools they need to succeed.</p>
            <div className="space-y-6">
              {contactDetails.map(d => (
                <div key={d.label} className="flex min-w-0 items-center gap-3 sm:gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all duration-300">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={d.icon} />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{d.label}</p>
                    <p className="break-words text-white font-medium">{d.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="p-6 sm:p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md shadow-xl">
          <h2 className="text-2xl font-bold text-white mb-6">Send a Message</h2>
          <form onSubmit={submitContact} className="space-y-4">
            <input value={contact.name} onChange={event => setContact({ ...contact, name: event.target.value })} required className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all" placeholder="Your Name" />
            <input type="email" value={contact.email} onChange={event => setContact({ ...contact, email: event.target.value })} required className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all" placeholder="Your Email" />
            <textarea rows={5} value={contact.message} onChange={event => setContact({ ...contact, message: event.target.value })} required className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all resize-none" placeholder="Your Message"></textarea>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-2xl transition-all">Open Email to Send</button>
            <p className="text-slate-500 text-xs text-center">Your default email application will open with the message filled in.</p>
          </form>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0f1d]">
      <div className="text-center">
        <h1 className="text-5xl sm:text-6xl font-black text-red-500 mb-4">403</h1>
        <h2 className="text-2xl font-bold text-white mb-4">Access Denied</h2>
        <p className="text-slate-400 mb-8">You do not have permission to access this page.</p>
        <Link to="/" className="px-8 py-3 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-500 transition-all">Go Home</Link>
      </div>
    </div>
  );
}

export function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0f1d]">
      <div className="text-center">
        <h1 className="text-6xl sm:text-8xl font-black text-slate-700 mb-4">404</h1>
        <h2 className="text-2xl font-bold text-white mb-4">Page Not Found</h2>
        <p className="text-slate-400 mb-8">The page you are looking for does not exist.</p>
        <Link to="/" className="px-8 py-3 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-500 transition-all">Return Home</Link>
      </div>
    </div>
  );
}
