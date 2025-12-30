import React from 'react';
import {
  Users,
  LayoutDashboard,
  CalendarCheck,
  ClipboardList,
  ClipboardCheck,
  LogOut,
} from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab, isSidebarOpen, setIsSidebarOpen, user, onLogout }) => {
  const userRole = user ? user.role : 'Staff';

  return (
    <aside
      className={`w-72 bg-white/80 backdrop-blur-lg border-r border-slate-100 fixed h-full flex-col z-30 transition-transform duration-300 ease-in-out md:flex md:translate-x-0 ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <div className="p-6 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-2.5 rounded-xl shadow-lg shadow-blue-500/30">
            <Users size={26} strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-slate-800">
              HRIS HIMA
            </h1>
            <p className="text-xs font-semibold text-blue-600 tracking-wide">
              PSDM SYSTEM
            </p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1.5">
        <p className="px-4 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
          Menu
        </p>
        {[
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
          { id: 'members', label: 'Data Anggota', icon: Users },
          { id: 'assessment', label: 'Penilaian', icon: CalendarCheck, roles: ['PSDM', 'Admin'] },
          { id: 'manage_events', label: 'Kelola Kegiatan', icon: ClipboardList, roles: ['PSDM', 'Admin'] },
          {
            id: 'attendance_history',
            label: 'Riwayat Absensi',
            icon: ClipboardCheck,
          },
        ]
          .filter(item => !item.roles || item.roles.includes(userRole))
          .map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-lg text-sm font-bold transition-all duration-200 ${
                activeTab === item.id
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
              }`}
            >
              <item.icon size={20} strokeWidth={2.5} />
              {item.label}
            </button>
          ))}
      </nav>

      <div className="p-4">
        <div className="bg-slate-50 border border-slate-200/80 p-4 rounded-xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-200 to-indigo-300"></div>
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">{user.name}</p>
              <p className="text-xs text-slate-500 font-medium">{user.role}</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 mt-4 px-4 py-2 bg-slate-200 text-slate-600 rounded-lg hover:bg-slate-300 transition-colors text-sm font-semibold"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
