import { useState } from 'react';
import { api } from '../../core/api';

export default function AddPatient() {
  const [form, setForm] = useState({ name: '', email: '', password: '', age: 0, gender: '' });
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState(null);

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const submit = async (e) => {
    e.preventDefault(); setMessage(''); setStatus(null);
    try {
      await api.post('/patients', { ...form, age: Number(form.age) });
      setMessage('Patient added successfully'); setStatus('success');
      setForm({ name: '', email: '', password: '', age: 0, gender: '' });
    } catch (err) { setMessage(err?.error?.message || 'Patient creation failed'); setStatus('error'); }
  };

  const inputCls = "w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all backdrop-blur-sm";

  return (
    <div className="relative min-h-[70vh] flex items-center justify-center py-8 px-4">
      <div className="w-full max-w-lg p-5 sm:p-8 md:p-10 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-2xl shadow-2xl">
        <div className="text-center mb-8">
          <div className="inline-block p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 mb-4">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">Register Patient</h2>
          <p className="text-slate-400 mt-2 text-sm uppercase tracking-widest font-bold italic opacity-70">✦ New Entry Protocol</p>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <input className={inputCls} placeholder="Full Name" value={form.name} onChange={e => set('name', e.target.value)} required />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="email" className={inputCls} placeholder="Email Address" value={form.email} onChange={e => set('email', e.target.value)} required />
            <input type="password" minLength={8} className={inputCls} placeholder="Access Password" value={form.password} onChange={e => set('password', e.target.value)} required />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="number" min="0" className={inputCls} placeholder="Age" value={form.age} onChange={e => set('age', e.target.value)} required />
            <select className={inputCls} value={form.gender} onChange={e => set('gender', e.target.value)} required>
              <option value="" disabled>Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
          <button type="submit" className="w-full bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-blue-500 text-white font-black py-4 rounded-2xl transition-all duration-300 uppercase tracking-widest shadow-lg mt-4">Finalize Registration</button>
        </form>
        {message && <div className={`mt-6 p-4 rounded-2xl text-sm text-center font-bold backdrop-blur-md border ${status === 'success' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-red-500/10 border-red-500/20 text-red-400'}`}>{message}</div>}
      </div>
    </div>
  );
}
