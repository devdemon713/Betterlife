import { useEffect, useState } from 'react';
import { api } from '../../core/api';

const statusOptions = [
  { id: 'all', label: 'All Doctors' },
  { id: 'active', label: 'Active' },
  { id: 'inactive', label: 'Inactive' },
];

const formatFee = (fee) => fee == null
  ? 'Not set'
  : new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(Number(fee));

const isDoctorActive = (doctor) => {
  const active = doctor.userId?.isActive ?? doctor.userId?.active;
  return active !== false;
};

export default function ViewDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [view, setView] = useState('table');
  const [status, setStatus] = useState('all');
  const [search, setSearch] = useState('');

  const fetchDoctors = async () => {
    setLoading(true);
    setError('');
    try {
      setDoctors(await api.get('/doctors/all'));
    } catch (err) {
      setError(err?.error?.message || 'Failed to fetch doctors');
      setDoctors([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchDoctors(); }, []);

  const filtered = doctors.filter(doctor => {
    const active = isDoctorActive(doctor);
    const matchesStatus = status === 'all' || (status === 'active' ? active : !active);
    const searchText = [
      doctor.userId?.name,
      doctor.userId?.email,
      doctor.specialization,
    ].filter(Boolean).join(' ').toLowerCase();
    return matchesStatus && searchText.includes(search.trim().toLowerCase());
  });

  const updateDoctorStatus = async (doctor) => {
    const userId = doctor.userId?._id || doctor.userId?.id;
    const currentlyActive = isDoctorActive(doctor);
    if (!userId) {
      setError('Unable to update this doctor because the user ID is missing.');
      return;
    }
    if (!window.confirm(`${currentlyActive ? 'Deactivate' : 'Restore'} this doctor?`)) return;

    setError('');
    try {
      await api.put(`/doctors/${userId}/${currentlyActive ? 'deactivate' : 'restore'}`);
      setDoctors(previous => previous.map(item => item._id === doctor._id
        ? { ...item, userId: { ...item.userId, active: !currentlyActive, isActive: !currentlyActive } }
        : item));
    } catch (err) {
      setError(err?.error?.message || `Failed to ${currentlyActive ? 'deactivate' : 'restore'} doctor`);
    }
  };

  const statusControl = (
    <div className="flex flex-wrap gap-1 rounded-xl border border-white/5 bg-slate-900/50 p-1" aria-label="Filter doctors by status">
      {statusOptions.map(option => (
        <button
          key={option.id}
          type="button"
          onClick={() => setStatus(option.id)}
          aria-pressed={status === option.id}
          className={`rounded-lg px-3 py-2 text-[10px] font-black uppercase transition-all ${
            status === option.id ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );

  const viewControl = (
    <div className="flex shrink-0 rounded-xl border border-white/5 bg-slate-900/50 p-1" aria-label="Choose doctor list layout">
      {['table', 'cards'].map(option => (
        <button
          key={option}
          type="button"
          onClick={() => setView(option)}
          aria-pressed={view === option}
          className={`rounded-lg px-3 py-2 text-[10px] font-black uppercase transition-all ${
            view === option ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="mb-4 h-8 w-8 animate-spin rounded-full border-2 border-blue-600 border-t-transparent"></div>
        <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Accessing Secure Records...</p>
      </div>
    );
  }

  return (
    <div className="min-w-0 space-y-6">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-2xl font-black tracking-tight text-white">Doctor Registry</h3>
            <p className="mt-1 text-xs text-slate-400">
              {filtered.length} of {doctors.length} doctor{doctors.length === 1 ? '' : 's'}
            </p>
          </div>
          <button
            type="button"
            onClick={fetchDoctors}
            className="self-start rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold text-slate-200 transition hover:bg-white/10 sm:self-auto"
          >
            Refresh
          </button>
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_auto_auto] lg:items-center">
          <input
            type="search"
            placeholder="Search name, email, or specialization..."
            value={search}
            onChange={event => setSearch(event.target.value)}
            className="min-w-0 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:border-blue-500/50 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          />
          {statusControl}
          {viewControl}
        </div>
      </div>

      {error && (
        <div role="alert" className="flex flex-col gap-3 rounded-2xl border border-red-500/30 bg-red-500/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium text-red-300">{error}</p>
          {doctors.length === 0 && (
            <button type="button" onClick={fetchDoctors} className="self-start text-xs font-bold text-red-200 underline sm:self-auto">
              Try again
            </button>
          )}
        </div>
      )}

      {!error && filtered.length === 0 && (
        <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-10 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
            {doctors.length === 0 ? 'No doctor profiles found' : 'No doctors match your filters'}
          </p>
        </div>
      )}

      {filtered.length > 0 && view === 'table' && (
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full min-w-[760px] text-left">
            <thead className="border-b border-white/10 bg-white/5">
              <tr>
                <th className="px-5 py-4 text-[10px] font-black uppercase text-slate-400">Doctor</th>
                <th className="px-5 py-4 text-[10px] font-black uppercase text-slate-400">Specialization</th>
                <th className="px-5 py-4 text-[10px] font-black uppercase text-slate-400">Consultation Fee</th>
                <th className="px-5 py-4 text-[10px] font-black uppercase text-slate-400">Available Days</th>
                <th className="px-5 py-4 text-[10px] font-black uppercase text-slate-400">Status</th>
                <th className="px-5 py-4 text-right text-[10px] font-black uppercase text-slate-400">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map(doctor => {
                const active = isDoctorActive(doctor);
                return (
                  <tr key={doctor._id} className="transition-colors hover:bg-white/5">
                    <td className="px-5 py-4">
                      <p className="font-bold text-white">{doctor.userId?.name || 'Unnamed doctor'}</p>
                      <p className="mt-1 text-xs text-slate-400">{doctor.userId?.email || 'No email'}</p>
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-200">{doctor.specialization || 'Not specified'}</td>
                    <td className="px-5 py-4 text-sm text-slate-200">{formatFee(doctor.consultationFee)}</td>
                    <td className="px-5 py-4 text-sm text-slate-300">{doctor.availableDays?.length ? doctor.availableDays.join(', ') : 'Not set'}</td>
                    <td className="px-5 py-4">
                      <span className={`rounded-full px-3 py-1 text-[10px] font-black uppercase ${active ? 'bg-emerald-500/10 text-emerald-300' : 'bg-slate-500/20 text-slate-300'}`}>
                        {active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => updateDoctorStatus(doctor)}
                        className={`rounded-lg px-3 py-2 text-[10px] font-black uppercase transition-colors ${active ? 'text-red-300 hover:bg-red-500/10' : 'text-emerald-300 hover:bg-emerald-500/10'}`}
                      >
                        {active ? 'Deactivate' : 'Restore'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {filtered.length > 0 && view === 'cards' && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map(doctor => {
            const active = isDoctorActive(doctor);
            return (
              <article key={doctor._id} className="min-w-0 rounded-2xl border border-white/10 bg-white/5 p-5 transition-colors hover:border-blue-500/40">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h4 className="break-words text-lg font-black text-white">{doctor.userId?.name || 'Unnamed doctor'}</h4>
                    <p className="mt-1 break-all text-sm text-slate-400">{doctor.userId?.email || 'No email'}</p>
                  </div>
                  <span className={`shrink-0 rounded-full px-3 py-1 text-[10px] font-black uppercase ${active ? 'bg-emerald-500/10 text-emerald-300' : 'bg-slate-500/20 text-slate-300'}`}>
                    {active ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <dl className="mt-5 space-y-3 text-sm">
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-slate-500">Specialization</dt>
                    <dd className="mt-1 text-slate-200">{doctor.specialization || 'Not specified'}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-slate-500">Consultation fee</dt>
                    <dd className="mt-1 text-slate-200">{formatFee(doctor.consultationFee)}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-slate-500">Available days</dt>
                    <dd className="mt-1 break-words text-slate-200">{doctor.availableDays?.length ? doctor.availableDays.join(', ') : 'Not set'}</dd>
                  </div>
                </dl>
                <button
                  type="button"
                  onClick={() => updateDoctorStatus(doctor)}
                  className={`mt-5 w-full rounded-xl py-3 text-xs font-black uppercase tracking-wide transition-colors ${active ? 'bg-red-500/10 text-red-300 hover:bg-red-500 hover:text-white' : 'bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500 hover:text-slate-950'}`}
                >
                  {active ? 'Deactivate Doctor' : 'Restore Doctor'}
                </button>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
