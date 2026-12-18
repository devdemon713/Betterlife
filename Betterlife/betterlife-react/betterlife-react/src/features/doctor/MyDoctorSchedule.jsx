import { useState, useEffect } from 'react';
import { api } from '../../core/api';

export default function MyDoctorSchedule() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/appointments/doctor')
      .then(rows => setAppointments([...(rows || [])].sort((a, b) => new Date(a.appointmentDate || a.date) - new Date(b.appointmentDate || b.date))))
      .catch(() => setError('Failed to load schedule'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex flex-col items-center justify-center py-20"><div className="w-10 h-10 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4"></div><p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Loading Schedule...</p></div>;

  const statusColor = (s) => s === 'completed' ? 'text-emerald-400' : s === 'cancelled' ? 'text-red-400' : 'text-indigo-300';

  return (
    <div className="min-w-0 space-y-6 sm:space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div><h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">My Schedule</h3><p className="text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] italic">✦ Patient Appointments</p></div>
        {error ? <span className="text-red-400 text-[10px] font-black uppercase">{error}</span> : <div className="self-start bg-indigo-500/10 px-4 py-2 rounded-2xl border border-indigo-500/20"><span className="text-indigo-400 text-xs font-bold">{appointments.length} Total</span></div>}
      </div>

      {appointments.length === 0 ? (
        <div className="text-center py-24 bg-white/5 rounded-[2.5rem] border border-dashed border-white/10"><p className="text-slate-500 font-bold uppercase tracking-widest text-sm">No appointments scheduled</p></div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {appointments.map(appt => {
            const d = new Date(appt.appointmentDate || appt.date);
            return (
              <div key={appt._id} className="group relative min-w-0 overflow-hidden bg-white/5 border border-white/10 p-4 sm:p-6 rounded-3xl hover:bg-white/[0.07] transition-all backdrop-blur-md">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500 opacity-30 group-hover:opacity-100 transition-opacity"></div>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex min-w-0 items-center gap-3 sm:gap-5">
                    <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex flex-col items-center justify-center text-indigo-300 border border-indigo-500/20">
                      <span className="text-[10px] font-black leading-none uppercase">{d.toLocaleString('default', { month: 'short' })}</span>
                      <span className="text-xl font-black leading-none">{d.getDate()}</span>
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-white font-bold text-lg leading-tight">{appt.patientId?.userId?.name || 'Patient'}</h4>
                      <p className="break-words text-indigo-400/80 text-[10px] font-black uppercase tracking-widest mt-1">{d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })} • {appt.timeSlot || 'Time TBD'}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="px-4 py-2 bg-slate-900/50 rounded-xl border border-white/5"><p className="text-[9px] text-slate-500 font-black uppercase tracking-tighter mb-0.5">Status</p><p className={`text-xs font-bold uppercase ${statusColor(appt.status)}`}>{appt.status || 'booked'}</p></div>
                    <div className="px-4 py-2 bg-slate-900/50 rounded-xl border border-white/5"><p className="text-[9px] text-slate-500 font-black uppercase tracking-tighter mb-0.5">Reference</p><p className="text-white text-xs font-mono tracking-widest">#{appt._id?.slice(-6)?.toUpperCase()}</p></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
