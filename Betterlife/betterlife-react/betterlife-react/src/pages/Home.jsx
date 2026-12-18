import { Link } from 'react-router-dom';
import Navbar from '../shared/Navbar';
import Footer from '../shared/Footer';

const moduleColors = {
  blue: { border: 'hover:border-blue-500/50', background: 'bg-blue-500/20', text: 'text-blue-400' },
  emerald: { border: 'hover:border-emerald-500/50', background: 'bg-emerald-500/20', text: 'text-emerald-400' },
  purple: { border: 'hover:border-purple-500/50', background: 'bg-purple-500/20', text: 'text-purple-400' },
};

export default function Home() {
  return (
    <div className="bg-[#0a0f1d] min-h-screen flex flex-col overflow-x-hidden selection:bg-blue-500 selection:text-white">
      <Navbar />
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full opacity-40"></div>
        <div className="absolute top-1/2 -right-24 w-[500px] h-[500px] bg-emerald-500/10 blur-[120px] rounded-full opacity-40"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-50 contrast-150"></div>
      </div>

      <section className="relative w-full pt-8 pb-12 sm:pb-16 md:pt-12 md:pb-24 px-4 sm:px-6 flex-shrink-0">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-block max-w-full px-3 sm:px-4 py-1.5 mb-6 rounded-full border border-blue-500/30 bg-blue-500/10 backdrop-blur-md">
            <span className="text-blue-400 text-[10px] sm:text-sm font-bold tracking-widest uppercase italic">✦ The Future of Healthcare Management</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black mb-6 sm:mb-8 leading-tight text-white tracking-tight">
            Precision Care, <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">Simplified Operations.</span>
          </h1>
          <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto text-slate-400 leading-relaxed">
            BetterLife bridges the gap between medical expertise and technological efficiency. Manage patients, schedules, and records in a single, high-performance ecosystem.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-6">
            <Link to="/login" className="group relative px-6 sm:px-8 py-4 rounded-2xl bg-blue-600 text-white font-bold overflow-hidden transition-all hover:shadow-[0_0_30px_-5px_rgba(37,99,235,0.6)]">
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-blue-400 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span className="relative z-10">Launch Dashboard</span>
            </Link>
            <Link to="/services" className="px-6 sm:px-8 py-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md text-white font-bold hover:bg-white/10 transition-all">
              Explore Features
            </Link>
          </div>
        </div>
      </section>

      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-10 flex-shrink-0">
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Powerful Core Modules</h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-blue-600 to-emerald-500 rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Smart Scheduling', desc: 'Book appointments on a doctor’s available days and manage your schedule in one place.', color: 'blue', path: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
            { title: 'Unified Portal', desc: 'Role-specific interfaces for administrators, doctors, and patients with role-based access control.', color: 'emerald', path: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' },
            { title: 'Medical Records', desc: 'Access appointment-linked diagnoses, prescriptions, notes, and uploaded files.', color: 'purple', path: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
          ].map(({ title, desc, color, path }) => {
            const colors = moduleColors[color];
            return (
              <div key={title} className={`group p-6 sm:p-8 rounded-3xl bg-white/5 border border-white/10 ${colors.border} transition-all hover:-translate-y-2 backdrop-blur-sm shadow-xl`}>
                <div className={`w-14 h-14 ${colors.background} rounded-2xl flex items-center justify-center mb-6 ${colors.text} group-hover:scale-110 transition-transform`}>
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={path} />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-4 text-white">{title}</h3>
                <p className="text-slate-400 leading-relaxed">{desc}</p>
              </div>
            );
          })}
        </div>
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
            <Link to="/login" className="inline-flex w-full sm:w-auto justify-center bg-white text-blue-700 px-6 sm:px-10 py-4 rounded-2xl font-bold text-base sm:text-lg hover:bg-blue-50 transition-all hover:scale-105 active:scale-95 shadow-xl">
              Sign In to Your Account
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
