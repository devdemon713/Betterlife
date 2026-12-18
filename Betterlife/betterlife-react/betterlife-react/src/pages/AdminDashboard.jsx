import { useState } from 'react';
import DashboardLayout from '../shared/DashboardLayout';
import ViewDoctors from '../features/admin/ViewDoctors';
import CreateDoctor from '../features/admin/CreateDoctor';
import AddPatient from '../features/admin/AddPatient';
import ViewPatients from '../features/admin/ViewPatients';
import RestorePatients from '../features/admin/RestorePatients';
import RestoreDoctors from '../features/admin/RestoreDoctors';

const menuItems = [
  { id: 'viewDoctors', label: 'View Doctors' },
  { id: 'createDoctor', label: 'Create Doctor' },
  { id: 'addPatient', label: 'Add Patient' },
  { id: 'viewPatients', label: 'View Patients' },
  { id: 'restorePatients', label: 'Restore Patients' },
  { id: 'restoreDoctors', label: 'Restore Doctors' },
];

const views = {
  viewDoctors: <ViewDoctors />,
  createDoctor: <CreateDoctor />,
  addPatient: <AddPatient />,
  viewPatients: <ViewPatients />,
  restorePatients: <RestorePatients />,
  restoreDoctors: <RestoreDoctors />,
};

export default function AdminDashboard() {
  const [view, setView] = useState('viewDoctors');

  return (
    <DashboardLayout title="Administrator Portal">
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10 bg-[#0a0f1d]">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-blue-600/15 blur-[100px] rounded-full"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 blur-[120px] rounded-full"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-50"></div>
      </div>

      <div className="space-y-6 relative z-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 bg-slate-900/40 p-1.5 rounded-[1.5rem] sm:rounded-[2rem] border border-white/5 backdrop-blur-md gap-1">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`min-h-12 py-2 px-1 sm:px-2 text-[9px] sm:text-[10px] md:text-xs leading-tight font-bold uppercase tracking-tighter md:tracking-wider break-words rounded-xl sm:rounded-2xl transition-all duration-300 ${
                view === item.id
                  ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]'
                  : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 p-3 sm:p-5 md:p-8 rounded-[1.75rem] sm:rounded-[2.5rem] shadow-2xl min-h-[60vh]">
          {views[view]}
        </div>
      </div>
    </DashboardLayout>
  );
}
