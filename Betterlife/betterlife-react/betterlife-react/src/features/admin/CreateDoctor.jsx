import { useState } from 'react';
import { api } from '../../core/api';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export default function CreateDoctor() {
  const [form, setForm] = useState({ name: '', email: '', password: '', specialization: '', consultationFee: 0, availableDays: [] });
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState(null);

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const toggleDay = (day) => {
    setForm(p => {
      const next = p.availableDays.includes(day)
        ? p.availableDays.filter(d => d !== day)
        : [...p.availableDays, day];
      return { ...p, availableDays: next };
    });
  };

  const submit = async (e) => {
    e.preventDefault(); setMessage(''); setStatus(null);
    if (form.availableDays.length === 0) {
      setMessage('Select at least one available day.');
      setStatus('error');
      return;
    }
    try {
      const res = await api.post('/doctors/create', { ...form, consultationFee: Number(form.consultationFee) });
      setMessage(res?.message ?? 'Doctor created successfully'); setStatus('success');
      setForm({ name: '', email: '', password: '', specialization: '', consultationFee: 0, availableDays: [] });
    } catch (err) { setMessage(err?.error?.message || 'Error creating doctor'); setStatus('error'); }
  };

  const inputCls = "w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all backdrop-blur-sm";

  return (
    <div className="relative min-h-[80vh] flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-lg p-5 sm:p-8 md:p-10 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl">
        <div className="text-center mb-8">
          <div className="inline-block p-3 rounded-2xl bg-blue-500/10 text-blue-400 mb-4">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" /></svg>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">Onboard Doctor</h2>
          <p className="text-slate-400 mt-2 text-sm uppercase tracking-widest font-bold italic opacity-70">✦ Administrator Access</p>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input className={inputCls} placeholder="Doctor Name" value={form.name} onChange={e => set('name', e.target.value)} required />
            <input type="email" className={inputCls} placeholder="Email Address" value={form.email} onChange={e => set('email', e.target.value)} required />
          </div>
          <input type="password" minLength={8} className={inputCls} placeholder="System Password" value={form.password} onChange={e => set('password', e.target.value)} required />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input className={inputCls} placeholder="Specialization" value={form.specialization} onChange={e => set('specialization', e.target.value)} required />
            <input type="number" min="0" step="0.01" className={inputCls} placeholder="Consultation Fee (₹)" value={form.consultationFee} onChange={e => set('consultationFee', e.target.value)} required />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] font-black text-slate-400 mb-3">Doctor Available Days</p>
            <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
              {DAYS.map(day => {
                const active = form.availableDays.includes(day);
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => toggleDay(day)}
                    className={`rounded-2xl px-4 py-3 text-xs font-black transition ${active ? 'bg-cyan-500 text-slate-950' : 'bg-white/5 text-slate-300 hover:bg-white/10'}`}
                  >
                    {day.slice(0, 3)}
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-[10px] text-slate-500">Select the working days for this doctor.</p>
          </div>
          <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-emerald-500 text-white font-black py-4 rounded-2xl transition-all duration-300 uppercase tracking-widest shadow-lg">Create Staff Profile</button>
        </form>
        {message && <div className={`mt-6 p-4 rounded-2xl text-sm text-center font-bold backdrop-blur-md border ${status === 'success' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-red-500/10 border-red-500/20 text-red-400'}`}>{message}</div>}
      </div>
    </div>
  );
}
