import { useState, useEffect } from 'react';
import { api } from '../../core/api';

export default function MyMedicalRecords() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/medical-records/my').then(setRecords).catch(() => setError('Protocol Error: Unable to sync health data')).finally(() => setLoading(false));
  }, []);

  const downloadAttachment = async (file) => {
    const blob = await api.getBlob(`/medical-records/files/${file.id}/download`);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = file.originalName || 'attachment'; a.click();
    URL.revokeObjectURL(url);
  };

  const viewAttachment = async (file) => {
    const blob = await api.getBlob(`/medical-records/files/${file.id}/download`);
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank', 'noopener');
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  };

  const downloadPrescription = (record) => {
    const doctorName = record?.doctorId?.userId?.name || 'doctor';
    const createdAt = record?.createdAt ? new Date(record.createdAt) : null;
    const dateLabel = createdAt && !isNaN(createdAt.getTime()) ? createdAt.toISOString().slice(0, 10) : 'date';
    const content = [
      `Doctor: Dr. ${doctorName}`,
      `Date: ${createdAt ? createdAt.toLocaleString() : (record?.createdAt || '')}`,
      `Diagnosis: ${record?.diagnosis || ''}`,
      `Prescription: ${record?.prescription || ''}`,
      `Notes: ${record?.notes || ''}`,
      '',
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const safeDoctor = String(doctorName).replace(/[^a-zA-Z0-9_-]+/g, '_');
    const a = document.createElement('a'); a.href = url; a.download = `prescription_${safeDoctor}_${dateLabel}.txt`; a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="w-10 h-10 border-2 border-teal-500 border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Decrypting Vault...</p>
    </div>
  );

  if (error) return (
    <div className="p-8 bg-red-500/10 border border-red-500/20 rounded-[2rem] text-center">
      <p className="text-red-400 font-black uppercase text-xs tracking-widest">{error}</p>
    </div>
  );

  return (
    <div className="min-w-0 space-y-6 sm:space-y-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-white/5 pb-8">
        <div>
          <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight">Health Vault</h3>
          <p className="text-teal-400 text-[10px] font-black uppercase tracking-[0.2em] italic">✦ Verified Clinical History</p>
        </div>
        <div className="flex items-center gap-2 text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
          <span className="text-[10px] font-black uppercase tracking-widest">Private Patient Records</span>
        </div>
      </div>

      {records.length === 0 ? (
        <div className="text-center py-24 bg-white/5 rounded-[2.5rem] border border-dashed border-white/10">
          <p className="text-slate-600 font-bold uppercase tracking-widest text-xs">No medical documentation found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8">
          {records.map((r, i) => (
            <div key={i} className="group relative bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden backdrop-blur-md flex flex-col md:flex-row hover:border-teal-500/30 transition-all">
              <div className="w-full md:w-48 bg-teal-500/5 border-b md:border-b-0 md:border-r border-white/5 p-5 sm:p-8 flex flex-col justify-center items-center text-center">
                <span className="text-teal-500 text-[10px] font-black uppercase tracking-widest mb-1 opacity-60">Verified Date</span>
                <span className="text-white font-black text-2xl tracking-tighter">{new Date(r.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                <span className="text-slate-500 text-xs font-bold mt-1">{new Date(r.createdAt).getFullYear()}</span>
              </div>

              <div className="min-w-0 flex-1 p-4 sm:p-6 md:p-10">
                <div className="flex flex-col gap-5 mb-6 sm:mb-8">
                  <div className="min-w-0">
                    <span className="text-teal-500 text-[9px] font-black uppercase tracking-widest block mb-1">Attending Physician</span>
                    <h4 className="break-words text-white font-black text-lg sm:text-xl tracking-tight">Dr. {r.doctorId?.userId?.name || 'Unassigned'}</h4>
                  </div>
                  <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start">
                    <button onClick={() => downloadPrescription(r)} className="w-full sm:w-auto bg-teal-500/10 border border-teal-500/20 text-teal-400 px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest">Download Prescription</button>
                    <div className="min-w-0 max-w-full bg-slate-900/80 px-4 py-3 rounded-xl border border-white/5">
                      <span className="text-[9px] text-slate-500 font-black uppercase block mb-1">Diagnosis</span>
                      <span className="break-words text-teal-400 text-sm font-bold">{r.diagnosis}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8">
                  <div className="space-y-2">
                    <h5 className="text-[10px] font-black text-white uppercase tracking-[0.2em] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span>Prescription
                    </h5>
                    <div className="break-words bg-white/5 rounded-2xl p-4 border border-white/5 text-slate-300 text-sm leading-relaxed italic">"{r.prescription}"</div>
                  </div>
                  <div className="space-y-2">
                    <h5 className="text-[10px] font-black text-white uppercase tracking-[0.2em] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-600"></span>Physician Notes
                    </h5>
                    <p className="break-words text-slate-400 text-sm leading-relaxed px-1">{r.notes || 'No additional observations recorded.'}</p>
                  </div>
                </div>

                {r.files?.length > 0 && (
                  <div className="mt-8 pt-6 border-t border-white/5">
                    <h5 className="text-[10px] font-black text-white uppercase tracking-[0.2em] flex items-center gap-2 mb-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span>Attachments
                    </h5>
                    <div className="space-y-2">
                      {r.files.map((f, fi) => (
                        <div key={fi} className="flex flex-col gap-3 bg-white/5 rounded-2xl p-3 sm:p-4 border border-white/5 sm:flex-row sm:items-center sm:justify-between">
                          <div className="min-w-0">
                            <div className="text-slate-200 text-sm font-bold truncate">{f.originalName || 'Attachment'}</div>
                            <div className="text-slate-500 text-[10px] font-black uppercase tracking-widest">{new Date(f.createdAt).toLocaleDateString()}</div>
                          </div>
                          <div className="grid grid-cols-2 gap-2 sm:flex sm:shrink-0">
                            <button onClick={() => viewAttachment(f)} className="bg-white/5 border border-white/10 text-white px-3 sm:px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest">View</button>
                            <button onClick={() => downloadAttachment(f)} className="bg-teal-500/10 border border-teal-500/20 text-teal-400 px-3 sm:px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest">Download</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 blur-[60px] pointer-events-none group-hover:bg-teal-500/10 transition-all"></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
