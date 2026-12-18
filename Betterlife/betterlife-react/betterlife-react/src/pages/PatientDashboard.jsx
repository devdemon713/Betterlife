import { useState } from 'react';
import DashboardLayout from '../shared/DashboardLayout';
import BookAppointment from '../features/patient/BookAppointment';
import MyAppointments from '../features/patient/MyAppointments';
import MyMedicalRecords from '../features/patient/MyMedicalRecords';

const navItems = [
  { id: 'book', label: 'New Appointment', icon: '➕' },
  { id: 'appointments', label: 'My Schedule', icon: '📅' },
  { id: 'records', label: 'Health Vault', icon: '📑' },
];

const views = {
  book: <BookAppointment />,
  appointments: <MyAppointments />,
  records: <MyMedicalRecords />,
};

export default function PatientDashboard() {
  const [view, setView] = useState('book');

  return (
    <DashboardLayout title="Health Portal">
      <div className="min-w-0 space-y-6 sm:space-y-10">
        <div className="relative p-6 sm:p-10 rounded-[2rem] sm:rounded-[3rem] bg-gradient-to-br from-emerald-600 to-teal-700 shadow-2xl shadow-emerald-900/30 overflow-hidden">
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight italic">Hello, Patient</h2>
            <p className="text-emerald-50 text-sm mt-3 font-medium opacity-90 leading-relaxed">
              Welcome to your BetterLife command center. From here, you can manage your consultations, access prescriptions, and track your wellness journey in real-time.
            </p>
          </div>
          <div className="absolute right-[-5%] top-[-20%] opacity-20 pointer-events-none">
            <svg className="w-40 sm:w-72" viewBox="0 0 200 200" fill="none">
              <path d="M40 100 Q 60 40, 100 100 T 160 100" stroke="white" strokeWidth="2" fill="none" />
              <circle cx="100" cy="100" r="80" stroke="white" strokeWidth="1" strokeDasharray="4 4" />
            </svg>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-2 p-2 bg-white/5 border border-white/10 rounded-[2rem] sm:rounded-[2.5rem] w-full sm:w-fit backdrop-blur-xl mx-auto md:mx-0">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`relative px-4 sm:px-8 py-4 rounded-[1.5rem] sm:rounded-[2rem] text-[10px] font-black uppercase tracking-widest transition-all duration-500 ${view === item.id ? 'text-white' : 'text-slate-500 hover:text-emerald-400'}`}
            >
              <span className={`absolute inset-0 rounded-[2rem] ${view === item.id ? 'bg-emerald-600 shadow-lg shadow-emerald-900/40' : ''}`}></span>
              <span className="relative z-10 flex items-center gap-3">
                <span className="text-base">{item.icon}</span>
                {item.label}
              </span>
            </button>
          ))}
        </div>

        <div className="min-h-[500px]">
          <div className="bg-white/[0.02] border border-white/5 rounded-[2rem] sm:rounded-[3rem] p-3 sm:p-4 md:p-8 backdrop-blur-sm">
            {views[view]}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
