import { useState, useEffect } from 'react';
import { api } from '../../core/api';

export default function AddMedicalRecord({ appointmentId }) {
  const [form, setForm] = useState({ diagnosis: '', prescription: '', notes: '' });
  const [selectedFile, setSelectedFile] = useState(null);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState(null);
  const [history, setHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState('');

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  useEffect(() => { loadHistory(); }, [appointmentId]);

  const loadHistory = async () => {
    setHistoryLoading(true); setHistoryError('');
    try { setHistory(await api.get(`/medical-records/history/${appointmentId}`)); }
    catch { setHistoryError('Unable to load previous records'); setHistory([]); }
    finally { setHistoryLoading(false); }
  };

  const viewAttachment = async (file) => {
    const blob = await api.getBlob(`/medical-records/files/${file.id}/download`);
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank', 'noopener');
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  };

  const downloadAttachment = async (file) => {
    const blob = await api.getBlob(`/medical-records/files/${file.id}/download`);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = file.originalName || 'attachment'; a.click();
    URL.revokeObjectURL(url);
  };

  const submit = async (e) => {
    e.preventDefault(); setMessage(''); setStatus(null);
    try {
      const created = await api.post('/medical-records', { appointmentId, ...form });
      const recordId = created?.record?._id;
      if (selectedFile && recordId) {
        const fd = new FormData(); fd.append('file', selectedFile);
        await api.postFormData(`/medical-records/${recordId}/files`, fd);
      }
      setMessage('Medical record synchronized successfully'); setStatus('success');
      setForm({ diagnosis: '', prescription: '', notes: '' }); setSelectedFile(null);
      await loadHistory();
    } catch (error) {
      setMessage(error?.error?.message || error?.message || 'Failed to save medical record');
      setStatus('error');
    }
  };

  const inputCls = "w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 transition-all backdrop-blur-sm";

  return (
    <div className="w-full max-w-lg min-w-0 mx-auto">
      <div className="p-4 sm:p-6 md:p-8 rounded-[1.75rem] sm:rounded-[2.5rem] bg-slate-900/40 border border-white/10 backdrop-blur-2xl shadow-2xl">
        <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
          <div className="p-3 rounded-2xl bg-teal-500/10 text-teal-400">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
          </div>
          <div><h4 className="text-xl font-black text-white tracking-tight">Clinical Record</h4><p className="text-teal-500 text-[10px] font-black uppercase tracking-widest italic opacity-80">✦ Session Documentation</p></div>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <input className={inputCls} placeholder="Primary Diagnosis" value={form.diagnosis} onChange={e => set('diagnosis', e.target.value)} required />
          <input className={inputCls} placeholder="Prescription / Medication" value={form.prescription} onChange={e => set('prescription', e.target.value)} required />
          <textarea className={`${inputCls} resize-none`} rows={4} placeholder="Clinical Notes & Observations" value={form.notes} onChange={e => set('notes', e.target.value)}></textarea>
          <div className="space-y-2">
            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 px-1">Upload File</div>
            <input type="file" onChange={e => setSelectedFile(e.target.files?.[0] || null)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-slate-300 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-teal-500/10 file:text-teal-400 file:font-black file:uppercase file:tracking-widest" />
          </div>
          <button type="submit" className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 text-white font-black py-4 rounded-2xl transition-all duration-300 uppercase tracking-widest shadow-lg mt-2">Commit to Ledger</button>
        </form>

        <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-white/10">
          <div className="flex flex-col gap-3 mb-4 sm:flex-row sm:items-center sm:justify-between">
            <div><h5 className="text-white font-black tracking-tight">Previous Records</h5><p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Patient-wise history</p></div>
            <button onClick={loadHistory} className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white text-[10px] font-black uppercase tracking-widest border border-white/10 transition-all">Refresh</button>
          </div>

          {historyLoading ? (
            <div className="flex flex-col items-center justify-center py-8"><div className="w-8 h-8 border-2 border-teal-500 border-t-transparent rounded-full animate-spin mb-3"></div></div>
          ) : historyError ? (
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-center"><p className="text-red-400 font-black uppercase text-[10px] tracking-widest">{historyError}</p></div>
          ) : history.length === 0 ? (
            <div className="text-center py-10 bg-white/5 rounded-2xl border border-dashed border-white/10"><p className="text-slate-600 font-bold uppercase tracking-widest text-[10px]">No previous records found</p></div>
          ) : (
            <div className="space-y-3">
              {history.map((h, i) => (
                <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-4">
                  <div className="flex flex-col items-start gap-3 sm:flex-row sm:justify-between">
                    <div className="min-w-0">
                      <div className="text-white font-black truncate">{h.diagnosis}</div>
                      <div className="text-slate-500 text-[10px] font-black uppercase tracking-widest">{new Date(h.createdAt).toLocaleDateString()} • Dr. {h.doctorId?.userId?.name || 'Unknown'}</div>
                    </div>
                    <div className="max-w-full break-words bg-slate-900/60 px-3 py-2 rounded-xl border border-white/5">
                      <div className="text-[9px] text-slate-500 font-black uppercase">Prescription</div>
                      <div className="text-teal-400 text-xs font-bold">{h.prescription}</div>
                    </div>
                  </div>
                  <div className="mt-3 text-slate-400 text-sm">{h.notes || 'No additional observations recorded.'}</div>
                  {h.files?.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-white/5">
                      <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">Attachments</div>
                      <div className="space-y-2">
                        {h.files.map((f, fi) => (
                          <div key={fi} className="flex flex-col gap-3 bg-slate-900/40 rounded-2xl p-3 border border-white/5 sm:flex-row sm:items-center sm:justify-between">
                            <div className="min-w-0"><div className="text-slate-200 text-xs font-bold truncate">{f.originalName || 'Attachment'}</div><div className="text-slate-500 text-[10px] font-black uppercase tracking-widest">{new Date(f.createdAt).toLocaleDateString()}</div></div>
                            <div className="grid grid-cols-2 gap-2 sm:flex sm:shrink-0">
                              <button onClick={() => viewAttachment(f)} className="bg-white/5 border border-white/10 text-white px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest">View</button>
                              <button onClick={() => downloadAttachment(f)} className="bg-teal-500/10 border border-teal-500/20 text-teal-400 px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest">Download</button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {message && <div className={`mt-6 p-4 rounded-2xl text-[10px] text-center font-black uppercase tracking-widest border ${status === 'success' ? 'bg-teal-500/10 border-teal-500/20 text-teal-400' : 'bg-red-500/10 border-red-500/20 text-red-400'}`}>{message}</div>}
      </div>
    </div>
  );
}
