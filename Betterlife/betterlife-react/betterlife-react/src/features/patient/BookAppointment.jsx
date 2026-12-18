import { useState, useEffect } from 'react';
import { api } from '../../core/api';

export default function BookAppointment() {
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({ doctorId: '', date: '' });
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState(null);

  useEffect(() => {
    api.get('/doctors').then(setDoctors).catch(() => setDoctors([]));
  }, []);

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const selectedDoctor = doctors.find(doc => doc._id === form.doctorId);
  const now = new Date();
  const minDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

  const isDateAllowed = (dateString) => {
    if (!selectedDoctor || !dateString) return true;
    const day = new Date(`${dateString}T00:00:00Z`).toLocaleDateString('en-US', {
      weekday: 'long',
      timeZone: 'UTC',
    });
    return selectedDoctor.availableDays?.includes(day);
  };

  const submit = async (e) => {
    e.preventDefault(); setMessage(''); setStatus(null);
    if (!selectedDoctor) {
      setMessage('Please select a doctor.'); setStatus('error'); return;
    }
    if (form.date && !isDateAllowed(form.date)) {
      setMessage(`Dr. ${selectedDoctor.userId?.name} is not available on that day.`); setStatus('error'); return;
    }

    try {
      await api.post('/appointments', { doctorId: form.doctorId, appointmentDate: form.date, timeSlot: '10:00 AM' });
      setMessage('Appointment secured successfully'); setStatus('success');
      setForm({ doctorId: '', date: '' });
    } catch (err) {
      setMessage(err?.error?.message || 'Scheduling conflict: Failed to book'); setStatus('error');
    }
  };

  return (
    <div className="relative min-h-[60vh] flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-md p-5 sm:p-8 md:p-10 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-2xl shadow-2xl relative">
        <div className="text-center mb-10">
          <div className="inline-block p-4 rounded-2xl bg-cyan-500/10 text-cyan-400 mb-4 shadow-inner">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">Schedule Visit</h2>
          <p className="text-slate-400 mt-2 text-[10px] font-black uppercase tracking-[0.2em] italic opacity-60">✦ BetterLife Appointment Protocol</p>
        </div>

        <form onSubmit={submit} className="space-y-6">
          <div className="relative">
            <select
              value={form.doctorId}
              onChange={e => set('doctorId', e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all backdrop-blur-sm appearance-none"
              required
            >
              <option value="" className="bg-slate-900 text-slate-500">Select Specialist</option>
              {doctors.map(doc => (
                <option key={doc._id} value={doc._id} className="bg-slate-900 text-white">
                  Dr. {doc.userId?.name} — {doc.specialization}
                </option>
              ))}
            </select>
            <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
          </div>

          {selectedDoctor && selectedDoctor.availableDays?.length > 0 && (
            <div className="p-4 rounded-2xl bg-slate-900/70 border border-cyan-500/20 text-slate-100 text-sm">
              <div className="font-black uppercase tracking-[0.2em] text-cyan-300 text-[10px] mb-2">Available Days</div>
              <div className="flex flex-wrap gap-2">
                {selectedDoctor.availableDays.map(day => (
                  <span key={day} className="px-3 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-black uppercase tracking-[0.18em] text-cyan-200">{day}</span>
                ))}
              </div>
            </div>
          )}

          <div>
            <label className="block text-[10px] font-black text-cyan-500 uppercase tracking-widest ml-4 mb-2">Preferred Date</label>
            <input
              type="date"
              min={minDate}
              value={form.date}
              onChange={e => set('date', e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all backdrop-blur-sm appearance-none cursor-pointer"
              required
            />
          </div>

          <button type="submit" className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-black py-4 rounded-2xl transition-all duration-300 uppercase tracking-widest shadow-lg">Confirm Slot</button>
        </form>

        {message && (
          <div className={`mt-8 p-4 rounded-2xl text-[10px] text-center font-black uppercase tracking-widest border backdrop-blur-md ${status === 'success' ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400' : 'bg-red-500/10 border-red-500/20 text-red-400'}`}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
}
