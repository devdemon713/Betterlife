import { useState } from 'react';
import DashboardLayout from '../shared/DashboardLayout';
import MyDoctorAppointments from '../features/doctor/MyDoctorAppointments';
import MyDoctorSchedule from '../features/doctor/MyDoctorSchedule';
import DoctorPerformance from '../features/doctor/DoctorPerformance';

const tabs = [
  { id: 'appointments', label: 'Patient Queue', icon: '📋' },
  { id: 'schedule', label: 'My Schedule', icon: '🗓️' },
  { id: 'analytics', label: 'Performance', icon: '📈' },
];

const views = {
  appointments: <MyDoctorAppointments />,
  schedule: <MyDoctorSchedule />,
  analytics: <DoctorPerformance />,
};

export default function DoctorDashboard() {
  const [view, setView] = useState('appointments');

  return (
    <DashboardLayout title="Clinical Operations">
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 p-5 sm:p-8 rounded-[1.75rem] sm:rounded-[2.5rem] bg-gradient-to-br from-indigo-600 to-blue-700 text-white shadow-2xl shadow-indigo-900/20 relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">Welcome back, Specialist</h2>
              <p className="text-indigo-100 text-sm mt-2 opacity-80 font-medium italic">You have active consultations waiting in the queue.</p>
            </div>
            <div className="absolute right-[-10%] top-[-20%] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          </div>
          <div className="p-5 sm:p-8 rounded-[1.75rem] sm:rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-md flex flex-col justify-center">
            <span className="text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] mb-1">Status</span>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-white font-bold text-xl tracking-tight">On Duty</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 p-1.5 bg-white/5 border border-white/10 rounded-[2rem] w-full sm:w-fit backdrop-blur-xl">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setView(tab.id)}
              className={`relative px-4 sm:px-6 py-3 rounded-[1.5rem] text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${view === tab.id ? 'text-white' : 'text-slate-500 hover:text-slate-300'}`}
            >
              <span className={`absolute inset-0 rounded-[1.5rem] ${view === tab.id ? 'bg-indigo-600 shadow-lg shadow-indigo-900/40' : ''}`}></span>
              <span className="relative z-10 flex items-center gap-2">
                <span className="text-sm">{tab.icon}</span>
                {tab.label}
              </span>
            </button>
          ))}
        </div>

        <div className="min-h-[400px]">
          {views[view] || (
            <div className="py-20 text-center bg-white/5 rounded-[2.5rem] border border-dashed border-white/10">
              <p className="text-slate-600 font-bold uppercase tracking-widest text-xs italic">Module initializing...</p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
