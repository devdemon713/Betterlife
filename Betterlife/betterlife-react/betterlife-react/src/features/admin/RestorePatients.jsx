import { useState, useEffect } from 'react';
import { api } from '../../core/api';

export default function RestorePatients() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/patients', { inactive: true }).then(setPatients).catch(() => setPatients([])).finally(() => setLoading(false));
  }, []);

  const restore = async (id) => {
    try { await api.put(`/patients/${id}/restore`); setPatients(prev => prev.filter(p => p._id !== id)); }
    catch { alert('Failed to restore patient'); }
  };

  if (loading) return <div className="flex justify-center py-20"><div className="w-10 h-10 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin"></div></div>;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-3">
        <div><h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">System Archives</h3><p className="text-purple-400 text-[10px] font-black uppercase tracking-[0.2em] italic">✦ Deactivated Patient Registry</p></div>
        <div className="hidden md:block"><span className="px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 text-[10px] font-black uppercase">Administrator Access</span></div>
      </div>
      {patients.length === 0 ? (
        <div className="text-center py-24 bg-white/5 rounded-[2.5rem] border border-dashed border-white/10 backdrop-blur-sm">
          <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">Archives are currently empty</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
          <table className="w-full min-w-[620px] text-left border-collapse">
            <thead className="bg-purple-500/10 border-b border-white/10">
              <tr>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Patient Details</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Contact Info</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Registry Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {patients.map(p => (
                <tr key={p._id} className="hover:bg-purple-500/5 transition-colors group">
                  <td className="px-6 py-5"><div className="text-white font-bold">{p.userId?.name}</div><div className="text-[10px] text-purple-400 font-mono">ARCHIVE_ID: {p._id?.slice(-6)?.toUpperCase()}</div></td>
                  <td className="px-6 py-5"><div className="text-slate-300 text-sm">{p.userId?.email}</div></td>
                  <td className="px-6 py-5 text-right"><button onClick={() => restore(p._id)} className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-[10px] font-black uppercase tracking-widest shadow-lg transition-all">Restore Record</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
