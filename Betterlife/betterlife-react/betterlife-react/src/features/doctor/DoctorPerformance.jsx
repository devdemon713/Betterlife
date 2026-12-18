import { useState, useEffect } from 'react';
import { api } from '../../core/api';

export default function DoctorPerformance() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [stats, setStats] = useState({ total: 0, completed: 0, upcoming: 0, cancelled: 0 });
  const [next, setNext] = useState(null);

  useEffect(() => {
    api.get('/appointments/doctor').then(rows => {
      const r = Array.isArray(rows) ? rows : [];
      setStats({
        total: r.length,
        completed: r.filter(a => a.status === 'completed').length,
        cancelled: r.filter(a => a.status === 'cancelled').length,
        upcoming: r.filter(a => a.status !== 'completed' && a.status !== 'cancelled').length,
      });
      const up = r.filter(a => a.status !== 'completed' && a.status !== 'cancelled').sort((a, b) => new Date(a.appointmentDate || a.date) - new Date(b.appointmentDate || b.date));
      setNext(up[0] || null);
    }).catch(() => setError('Failed to load performance')).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex flex-col items-center justify-center py-20"><div className="w-10 h-10 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4"></div></div>;

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div><h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">Performance</h3><p className="text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] italic">✦ Consultation Summary</p></div>
        {error && <span className="text-red-400 text-[10px] font-black uppercase">{error}</span>}
      </div>
      {!error && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-6 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md"><div className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Total</div><div className="text-white text-3xl font-black tracking-tight mt-1">{stats.total}</div></div>
            <div className="p-6 rounded-[2rem] bg-emerald-500/10 border border-emerald-500/20 backdrop-blur-md"><div className="text-emerald-400 text-[10px] font-black uppercase tracking-widest">Completed</div><div className="text-emerald-200 text-3xl font-black tracking-tight mt-1">{stats.completed}</div></div>
            <div className="p-6 rounded-[2rem] bg-indigo-500/10 border border-indigo-500/20 backdrop-blur-md"><div className="text-indigo-300 text-[10px] font-black uppercase tracking-widest">Upcoming</div><div className="text-white text-3xl font-black tracking-tight mt-1">{stats.upcoming}</div></div>
            <div className="p-6 rounded-[2rem] bg-red-500/10 border border-red-500/20 backdrop-blur-md"><div className="text-red-400 text-[10px] font-black uppercase tracking-widest">Cancelled</div><div className="text-red-200 text-3xl font-black tracking-tight mt-1">{stats.cancelled}</div></div>
          </div>
          <div className="p-5 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-md">
            <h4 className="text-white font-black text-xl tracking-tight">Next Appointment</h4>
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mt-1">Nearest upcoming patient slot</p>
            {next ? (
              <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div><div className="text-indigo-400 text-[10px] font-black uppercase tracking-widest">Patient</div><div className="text-white font-black text-2xl tracking-tight">{next.patientId?.userId?.name || 'Patient'}</div></div>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="px-4 py-3 bg-slate-900/50 rounded-2xl border border-white/5"><div className="text-[9px] text-slate-500 font-black uppercase tracking-tighter">Date</div><div className="text-white text-sm font-bold">{new Date(next.appointmentDate || next.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</div></div>
                  <div className="px-4 py-3 bg-slate-900/50 rounded-2xl border border-white/5"><div className="text-[9px] text-slate-500 font-black uppercase tracking-tighter">Time</div><div className="text-white text-sm font-bold">{next.timeSlot || 'Time TBD'}</div></div>
                </div>
              </div>
            ) : (
              <div className="mt-6 text-center py-10 bg-slate-900/30 rounded-[2rem] border border-dashed border-white/10"><p className="text-slate-500 font-bold uppercase tracking-widest text-xs">No upcoming appointments</p></div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
