import React, { useState, useMemo, useEffect } from 'react';
import { 
  Users, 
  CalendarCheck, 
  BarChart3, 
  Award, 
  LayoutDashboard, 
  Search,
  Plus,
  Save,
  UserX,
  UserCheck,
  TrendingUp,
  AlertCircle,
  X,
  User,
  Menu,
  ClipboardList,
  Edit,
  Trash2,
  ClipboardCheck
} from 'lucide-react';

// --- DATA AWAL (MOCK DATA) ---
const DIVISI = ["BPH", "Humas", "Medkom", "KWU", "Ristek", "PSDM"];

const INITIAL_MEMBERS = [
  { id: 1, name: "Andi Saputra", division: "BPH", role: "Ketua Hima", attendance: 90, performance: 95, status: "Active", history: [{ date: "22/07/2024", event: "Rapat Kerja Awal", score: 95, note: "Presentasi yang bagus" }] },
  { id: 2, name: "Budi Santoso", division: "Ristek", role: "Staff", attendance: 45, performance: 60, status: "Warning", history: [] },
  { id: 3, name: "Citra Lestari", division: "Humas", role: "Staff", attendance: 85, performance: 88, status: "Active", history: [] },
  { id: 4, name: "Dewi Anggraeni", division: "Medkom", role: "Staff", attendance: 30, performance: 40, status: "Inactive", history: [] },
  { id: 5, name: "Eko Prasetyo", division: "KWU", role: "Koordinator", attendance: 95, performance: 92, status: "Active", history: [] },
  { id: 6, name: "Fajar Nugraha", division: "PSDM", role: "Staff", attendance: 100, performance: 98, status: "Active", history: [] },
  { id: 7, name: "Gita Pertiwi", division: "Ristek", role: "Staff", attendance: 70, performance: 75, status: "Active", history: [] },
  { id: 8, name: "Hendra Gunawan", division: "Medkom", role: "Staff", attendance: 60, performance: 65, status: "Warning", history: [] },
];

const INITIAL_EVENTS = [
  { id: 1, name: "Rapat Kerja Awal", date: "2024-02-10", type: "Rapat" },
  { id: 2, name: "Webinar Nasional", date: "2024-03-15", type: "Proker" },
  { id: 3, name: "Gathering Anggota", date: "2024-04-01", type: "Internal" },
  { id: 4, name: "Malam Keakraban", date: "2024-05-20", type: "Internal" },
];

const INITIAL_ATTENDANCE = [
    { eventId: 1, memberId: 1 }, { eventId: 1, memberId: 3 }, { eventId: 1, memberId: 5 }, { eventId: 1, memberId: 6 }, { eventId: 1, memberId: 7 },
    { eventId: 2, memberId: 1 }, { eventId: 2, memberId: 2 }, { eventId: 2, memberId: 3 }, { eventId: 2, memberId: 4 }, { eventId: 2, memberId: 5 }, { eventId: 2, memberId: 6 }, { eventId: 2, memberId: 7 }, { eventId: 2, memberId: 8 },
];

// --- KOMPONEN UI ---

const Badge = ({ status }) => {
  const styles = {
    Active: "bg-emerald-100 text-emerald-700 border-emerald-200",
    Warning: "bg-amber-100 text-amber-700 border-amber-200",
    Inactive: "bg-rose-100 text-rose-700 border-rose-200",
  }[status] || "bg-slate-100 text-slate-700 border-slate-200";
  
  const text = {
    Active: 'Aman',
    Warning: 'Pantau',
    Inactive: 'Bahaya'
  }[status] || 'Unknown';

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styles}`}>
      {text}
    </span>
  );
};

const Card = ({ title, value, subtext, icon: Icon, colorClass }) => (
  <div className="bg-white/60 p-5 rounded-2xl shadow-sm border border-slate-200/80 flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all backdrop-blur-lg">
    <div className="flex items-start justify-between">
      <p className="text-sm font-semibold text-slate-600">{title}</p>
      <div className={`p-2.5 rounded-xl ${colorClass.replace('text-', 'bg-').replace('600', '100')} ${colorClass}`}>
        <Icon size={20} />
      </div>
    </div>
    <div>
      <h3 className="text-3xl font-extrabold text-slate-800 mt-3">{value}</h3>
      {subtext && <p className={`text-xs mt-1 font-bold ${colorClass}`}>{subtext}</p>}
    </div>
  </div>
);

const EventTypeBadge = ({ type }) => {
  const styles = {
    Proker: "bg-blue-100 text-blue-700",
    Rapat: "bg-green-100 text-green-700",
    Internal: "bg-yellow-100 text-yellow-700",
    Tugas: "bg-purple-100 text-purple-700",
  }[type] || "bg-slate-100 text-slate-700";

  return (
    <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${styles}`}>
      {type}
    </span>
  );
};

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fadeIn" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-slideUp" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center p-5 border-b border-slate-100">
          <h3 className="text-lg font-bold text-slate-800">{title}</h3>
          <button onClick={onClose} className="p-1 rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors">
            <X size={20} />
          </button>
        </div>
        <div className="p-6 max-h-[75vh] overflow-y-auto no-scrollbar">
          {children}
        </div>
      </div>
    </div>
  );
};


// --- KOMPONEN UTAMA ---

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [members, setMembers] = useState(INITIAL_MEMBERS);
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [attendanceRecords, setAttendanceRecords] = useState(INITIAL_ATTENDANCE);

  const [selectedDivision, setSelectedDivision] = useState("All");
  
  // State for Assessment
  const [selectedEventId, setSelectedEventId] = useState(INITIAL_EVENTS[0].id);
  const [tempScores, setTempScores] = useState({});
  const [assessmentNote, setAssessmentNote] = useState("");
  const [checkedMembers, setCheckedMembers] = useState(new Set());

  // State for Member CRUD
  const [isMemberModalOpen, setIsMemberModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [memberForm, setMemberForm] = useState({ name: "", division: "PSDM", role: "Staff" });
  
  const [selectedMemberDetail, setSelectedMemberDetail] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // State for Event CRUD
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [eventForm, setEventForm] = useState({ name: "", date: "", type: "Proker", task_description: "", division: "" });

  // State for Attendance History
  const [viewingAttendanceEvent, setViewingAttendanceEvent] = useState(null);

  // --- LOGIKA ---

  useEffect(() => {
    // When selectedEventId changes, initialize the checkedMembers state
    const presentMemberIds = attendanceRecords
      .filter(rec => rec.eventId === selectedEventId)
      .map(rec => rec.memberId);
    setCheckedMembers(new Set(presentMemberIds));
  }, [selectedEventId, attendanceRecords]);


  const stats = useMemo(() => {
    const total = members.length;
    const active = members.filter(m => m.status === "Active").length;
    const warning = members.filter(m => m.status === "Warning").length;
    const inactive = members.filter(m => m.status === "Inactive").length;
    const avgPerformance = total > 0 ? (members.reduce((acc, m) => acc + m.performance, 0) / total).toFixed(1) : 0;
    return { total, active, warning, inactive, avgPerformance };
  }, [members]);

  const isTaskForDivision = useMemo(() => {
    const selectedEvent = events.find(e => e.id === selectedEventId);
    return selectedEvent && selectedEvent.type === 'Tugas' && selectedEvent.division;
  }, [events, selectedEventId]);

  const assessmentMembers = useMemo(() => {
    const selectedEvent = events.find(e => e.id === selectedEventId);

    if (selectedEvent && selectedEvent.type === 'Tugas' && selectedEvent.division) {
      return members.filter(member => member.division === selectedEvent.division);
    }

    if (selectedDivision === 'All') {
      return members;
    }
    return members.filter(member => member.division === selectedDivision);
  }, [members, events, selectedEventId, selectedDivision]);

  const handleScoreChange = (memberId, value) => {
    setTempScores(prev => ({ ...prev, [memberId]: parseInt(value) }));
  };

  const handleAttendanceChange = (memberId) => {
    setCheckedMembers(prev => {
        const newSet = new Set(prev);
        if (newSet.has(memberId)) {
            newSet.delete(memberId);
        } else {
            newSet.add(memberId);
        }
        return newSet;
    });
  };

  const submitAssessment = () => {
    const eventName = events.find(e => e.id === selectedEventId)?.name;
    const membersToAssess = assessmentMembers.map(m => m.id);
    
    // Update Member Performance and History
    const updatedMembers = members.map(m => {
      if (membersToAssess.includes(m.id) && tempScores[m.id] !== undefined) {
        const score = tempScores[m.id];
        const newPerf = Math.round((m.performance * 0.7) + (score * 0.3));
        let newStatus = newPerf < 50 ? "Inactive" : newPerf < 75 ? "Warning" : "Active";
        const newHistory = {
          date: new Date().toLocaleDateString("id-ID", { day: '2-digit', month: '2-digit', year: 'numeric' }),
          event: eventName,
          score: score,
          note: assessmentNote || "-"
        };
        return { ...m, performance: newPerf, status: newStatus, history: [newHistory, ...(m.history || [])] };
      }
      return m;
    });
    setMembers(updatedMembers);

    // Update Attendance Records
    const otherEventRecords = attendanceRecords.filter(rec => rec.eventId !== selectedEventId);
    const newRecords = Array.from(checkedMembers).map(memberId => ({ eventId: selectedEventId, memberId }));
    setAttendanceRecords([...otherEventRecords, ...newRecords]);

    setTempScores({});
    setAssessmentNote("");
    alert("Penilaian dan absensi berhasil disimpan!");
    setActiveTab("dashboard");
  };
  
  // --- Member CRUD Handlers ---
  const handleOpenMemberModal = (member = null) => {
    if (member) {
      setEditingMember(member);
      setMemberForm(member);
    } else {
      setEditingMember(null);
      setMemberForm({ name: "", division: "PSDM", role: "Staff" });
    }
    setIsMemberModalOpen(true);
  };

  const handleCloseMemberModal = () => {
    setIsMemberModalOpen(false);
    setEditingMember(null);
    setMemberForm({ name: "", division: "PSDM", role: "Staff" });
  };
  
  const handleMemberFormChange = (e) => {
    const { name, value } = e.target;
    setMemberForm(prev => ({ ...prev, [name]: value }));
  };

  const handleMemberSubmit = (e) => {
    e.preventDefault();
    if (editingMember) {
      setMembers(members.map(m => m.id === editingMember.id ? { ...m, ...memberForm } : m));
    } else {
      const newId = members.length > 0 ? Math.max(...members.map(m => m.id)) + 1 : 1;
      const newMemberData = { id: newId, ...memberForm, attendance: 100, performance: 80, status: "Active", history: [] };
      setMembers([newMemberData, ...members]);
    }
    handleCloseMemberModal();
  };
  
  const handleDeleteMember = (id) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus anggota ini? Ini tidak dapat diurungkan.")) {
      setMembers(members.filter(m => m.id !== id));
      setAttendanceRecords(attendanceRecords.filter(rec => rec.memberId !== id));
    }
  };

  // --- Event CRUD Handlers ---
  const handleOpenEventModal = (event = null) => {
    if (event) {
      setEditingEvent(event);
      setEventForm(event);
    } else {
      setEditingEvent(null);
      setEventForm({ name: "", date: "", type: "Proker", task_description: "", division: "" });
    }
    setIsEventModalOpen(true);
  };

  const handleCloseEventModal = () => {
    setIsEventModalOpen(false);
    setEditingEvent(null);
    setEventForm({ name: "", date: "", type: "Proker", task_description: "", division: "" });
  };

  const handleEventFormChange = (e) => {
    const { name, value } = e.target;
    setEventForm(prev => ({ ...prev, [name]: value }));
  };
  
  const handleEventSubmit = (e) => {
    e.preventDefault();
    if (editingEvent) {
      setEvents(events.map(ev => ev.id === editingEvent.id ? { ...ev, ...eventForm } : ev));
    } else {
      const newId = events.length > 0 ? Math.max(...events.map(ev => ev.id)) + 1 : 1;
      setEvents([...events, { id: newId, ...eventForm }]);
    }
    handleCloseEventModal();
  };

  const handleDeleteEvent = (id) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus kegiatan ini? Semua data absensi terkait akan ikut terhapus.")) {
      setEvents(events.filter(ev => ev.id !== id));
      setAttendanceRecords(attendanceRecords.filter(rec => rec.eventId !== id));
    }
  };


  const Sidebar = () => (
    <aside className={`w-72 bg-white/80 backdrop-blur-lg border-r border-slate-100 fixed h-full flex-col z-30 transition-transform duration-300 ease-in-out md:flex md:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="p-6 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-2.5 rounded-xl shadow-lg shadow-blue-500/30">
            <Users size={26} strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-slate-800">HRIS HIMA</h1>
            <p className="text-xs font-semibold text-blue-600 tracking-wide">PSDM SYSTEM</p>
          </div>
        </div>
      </div>
      
      <nav className="flex-1 p-4 space-y-1.5">
        <p className="px-4 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Menu</p>
        {[
          { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
          { id: "members", label: "Data Anggota", icon: Users },
          { id: "assessment", label: "Penilaian", icon: CalendarCheck },
          { id: "manage_events", label: "Kelola Kegiatan", icon: ClipboardList },
          { id: "attendance_history", label: "Riwayat Absensi", icon: ClipboardCheck },
        ].map(item => (
          <button 
            key={item.id}
            onClick={() => { setActiveTab(item.id); setIsSidebarOpen(false); }}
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
        <div className="bg-slate-50 border border-slate-200/80 p-4 rounded-xl flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
             <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-200 to-indigo-300"></div>
          </div>
          <div>
            <p className="text-sm font-bold text-slate-800">Coor PSDM</p>
            <p className="text-xs text-slate-500 font-medium">Administrator</p>
          </div>
        </div>
      </div>
    </aside>
  );

  return (
    <div className="flex min-h-screen font-sans text-slate-900 antialiased" style={{ backgroundImage: 'radial-gradient(circle at 15% 50%, rgba(219, 234, 254, 0.4), transparent 20%), radial-gradient(circle at 85% 30%, rgba(209, 250, 229, 0.4), transparent 25%)' }}>
      
      <Sidebar />
      {isSidebarOpen && <div className="fixed inset-0 bg-black/20 z-20 md:hidden" onClick={() => setIsSidebarOpen(false)}></div>}

      <header className="md:hidden fixed w-full bg-white/80 z-10 border-b border-slate-200/80 backdrop-blur-sm px-4 py-3 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-2 font-bold text-slate-800 text-lg">
          <div className="bg-blue-600 text-white p-1.5 rounded-lg">
            <Users size={20} />
          </div>
          HRIS HIMA
        </div>
        <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-slate-600">
          <Menu />
        </button>
      </header>

      <main className="flex-1 md:ml-72 p-4 md:p-6 pt-20 md:pt-6">
        <div className="min-h-full">
        
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">
              {{
                'dashboard': 'Ringkasan Organisasi', 
                'members': 'Database Anggota', 
                'assessment': 'Input Penilaian',
                'manage_events': 'Kelola Daftar Kegiatan',
                'attendance_history': 'Riwayat Absensi Kegiatan',
              }[activeTab]}
            </h2>
            <p className="text-slate-500 font-medium mt-1">
              {{
                'dashboard': 'Pantau kesehatan organisasi secara real-time.',
                'members': `Total ${members.length} fungsionaris terdaftar.`,
                'assessment': 'Evaluasi kontribusi & catat kehadiran anggota.',
                'manage_events': 'Tambah, edit, atau hapus data kegiatan.',
                'attendance_history': 'Lihat catatan kehadiran per kegiatan.'
              }[activeTab]}
            </p>
          </div>
          {activeTab === 'members' && ( <button onClick={() => handleOpenMemberModal()} className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-md shadow-blue-500/30 transition-all font-semibold text-sm transform hover:-translate-y-0.5"><Plus size={18} strokeWidth={3} /> Tambah Anggota</button> )}
          {activeTab === 'manage_events' && ( <button onClick={() => handleOpenEventModal()} className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-md shadow-blue-500/30 transition-all font-semibold text-sm transform hover:-translate-y-0.5"><Plus size={18} strokeWidth={3} /> Tambah Kegiatan</button> )}
        </header>

        {activeTab === 'dashboard' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card title="Total Anggota" value={stats.total} subtext={`${stats.active} Aktif`} icon={Users} colorClass="text-blue-600" />
              <Card title="Kinerja" value={`${stats.avgPerformance}%`} subtext="Rata-rata" icon={TrendingUp} colorClass="text-emerald-600" />
              <Card title="Zona Bahaya" value={stats.inactive} subtext="Butuh Penanganan" icon={UserX} colorClass="text-rose-600" />
              <Card title="Zona Pantau" value={stats.warning} subtext="Perlu Motivasi" icon={AlertCircle} colorClass="text-amber-500" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="bg-white/60 backdrop-blur-lg p-6 rounded-2xl shadow-sm border border-slate-200/80 lg:col-span-2">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-lg font-bold text-slate-800">Kinerja Per Divisi</h3>
                      <p className="text-sm text-slate-500">Rata-rata skor kinerja anggota.</p>
                    </div>
                    <div className="p-2 bg-slate-100 rounded-lg text-slate-400"><BarChart3 size={20} /></div>
                  </div>
                  <div className="space-y-4">
                    {DIVISI.map(div => {
                      const divMembers = members.filter(m => m.division === div);
                      const avg = divMembers.length ? (divMembers.reduce((acc, m) => acc + m.performance, 0) / divMembers.length) : 0;
                      const gradientClass = avg >= 80 ? 'from-emerald-400 to-green-500' : avg > 60 ? 'from-amber-400 to-yellow-500' : 'from-rose-500 to-red-600';
                      return (
                        <div key={div}>
                          <div className="flex justify-between text-sm font-medium mb-1.5">
                            <span className="text-slate-700 font-semibold">{div}</span>
                            <span className="text-slate-500 font-bold">{avg.toFixed(0)}%</span>
                          </div>
                          <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden"><div className={`h-full rounded-full transition-all duration-1000 ease-out bg-gradient-to-r ${gradientClass}`} style={{ width: `${avg}%` }}></div></div>
                        </div>
                      )
                    })}
                  </div>
                </div>

              <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl shadow-lg text-white">
                <div className="flex items-start justify-between mb-4">
                  <div><h3 className="text-lg font-bold">Top 3 Fungsionaris</h3><p className="text-slate-400 text-sm">Kinerja Tertinggi</p></div>
                  <Award className="text-yellow-400" size={28} />
                </div>
                <div className="space-y-3">
                  {[...members].sort((a,b) => b.performance - a.performance).slice(0, 3).map((m, idx) => (
                    <div key={m.id} className="flex items-center gap-3 bg-white/5 p-2.5 rounded-lg border border-white/10">
                      <div className="w-8 h-8 rounded-md bg-slate-700 text-white flex items-center justify-center font-bold text-sm">{idx + 1}</div>
                      <div className="flex-1"><p className="font-bold text-sm truncate">{m.name}</p><p className="text-xs text-slate-400">{m.division}</p></div>
                      <div className="text-right"><p className="font-bold text-emerald-400">{m.performance}%</p></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'members' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col lg:flex-row justify-between items-center gap-3 bg-white/70 backdrop-blur-sm p-3 rounded-xl shadow-sm border border-slate-200/80 sticky top-20 md:top-2 z-10">
              <div className="flex gap-1.5 bg-slate-100 p-1.5 rounded-lg">
                <button onClick={() => setSelectedDivision("All")} className={`px-3 py-1.5 rounded-md text-sm font-bold whitespace-nowrap transition-colors ${selectedDivision === "All" ? 'bg-white text-slate-800 shadow-sm' : 'bg-transparent text-slate-500 hover:text-slate-800'}`}>Semua Divisi</button>
                {DIVISI.map(d => (
                  <button key={d} onClick={() => setSelectedDivision(d)} className={`px-3 py-1.5 rounded-md text-sm font-bold whitespace-nowrap transition-colors ${selectedDivision === d ? 'bg-white text-slate-800 shadow-sm' : 'bg-transparent text-slate-500 hover:text-slate-800'}`}>{d}</button>
                ))}
              </div>
              <div className="relative w-full lg:w-64">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input type="text" placeholder="Cari nama anggota..." className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"/>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredMembers.map(member => (
                <div key={member.id} className="group bg-white/60 backdrop-blur-lg p-5 rounded-2xl shadow-sm border border-slate-200/80 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full bg-slate-100 flex items-center justify-center border-2 border-white shadow-sm"><User size={20} className="text-slate-500" /></div>
                      <div>
                        <h4 className="font-bold text-slate-800">{member.name}</h4>
                        <p className="text-xs font-medium text-slate-500">{member.division} • {member.role}</p>
                      </div>
                    </div>
                    <Badge status={member.status} />
                  </div>
                  <div className="space-y-3 py-2">
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1"><span className="text-slate-500">Kehadiran</span><span className="text-slate-700">{member.attendance}%</span></div>
                      <div className="h-2 bg-slate-200/70 rounded-full overflow-hidden"><div className="h-full bg-blue-500 rounded-full" style={{ width: `${member.attendance}%` }}></div></div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1"><span className="text-slate-500">Kinerja</span><span className={`${member.performance < 60 ? 'text-rose-600' : 'text-emerald-600'}`}>{member.performance}%</span></div>
                      <div className="h-2 bg-slate-200/70 rounded-full overflow-hidden"><div className={`h-full rounded-full ${member.performance < 60 ? 'bg-rose-500' : 'bg-emerald-500'}`} style={{ width: `${member.performance}%` }}></div></div>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-slate-100 flex gap-2">
                    <button onClick={() => handleOpenMemberModal(member)} className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm font-bold bg-slate-100 text-slate-600 rounded-lg hover:bg-blue-100 hover:text-blue-600 transition-colors"><Edit size={14}/>Edit</button>
                    <button onClick={() => setSelectedMemberDetail(member)} className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm font-bold bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition-colors">Detail</button>
                     <button onClick={() => handleDeleteMember(member.id)} className="p-2 text-slate-500 hover:text-rose-600 rounded-md hover:bg-rose-100 transition-colors"><Trash2 size={16} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {activeTab === 'assessment' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white/60 backdrop-blur-lg p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200/80">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-200/80 pb-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-800">Formulir Penilaian & Absensi</h2>
                  <p className="text-slate-500 text-sm">Pilih kegiatan, beri nilai, dan centang kehadiran.</p>
                </div>
                <div className="w-full md:w-60">
                   <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Pilih Kegiatan</label>
                   <select value={selectedEventId} onChange={(e) => setSelectedEventId(Number(e.target.value))} className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500">
                    {events.map(e => (<option key={e.id} value={e.id}>{e.name}</option>))}
                  </select>
                </div>
              </div>

              <div className="flex gap-1.5 bg-slate-100 p-1.5 rounded-lg mb-4 w-full overflow-x-auto no-scrollbar">
                <button onClick={() => setSelectedDivision("All")} className={`px-3 py-1.5 rounded-md text-sm font-bold whitespace-nowrap transition-colors ${selectedDivision === "All" && !isTaskForDivision ? 'bg-white text-slate-800 shadow-sm' : 'bg-transparent text-slate-500 hover:text-slate-800'} ${isTaskForDivision ? 'cursor-not-allowed text-slate-400' : ''}`} disabled={isTaskForDivision}>Semua Divisi</button>
                {DIVISI.map(d => (<button key={d} onClick={() => setSelectedDivision(d)} className={`px-3 py-1.5 rounded-md text-sm font-bold whitespace-nowrap transition-colors ${selectedDivision === d && !isTaskForDivision ? 'bg-white text-slate-800 shadow-sm' : 'bg-transparent text-slate-500 hover:text-slate-800'} ${isTaskForDivision ? 'cursor-not-allowed text-slate-400' : ''}`} disabled={isTaskForDivision}>{d}</button>))}
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                <table className="w-full">
                  <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                    <tr>
                      <th className="px-5 py-3 text-left">Nama Anggota</th>
                      <th className="px-5 py-3 text-center">Kehadiran</th>
                      <th className="px-5 py-3 text-left w-[300px]">Skor Kinerja (0-100)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {assessmentMembers.map(m => (
                      <tr key={m.id} className="hover:bg-blue-50/50 transition-colors">
                        <td className="px-5 py-3 align-middle"><div className="font-bold text-slate-800">{m.name}</div><div className="text-xs text-slate-500">{m.division}</div></td>
                        <td className="px-5 py-3 text-center align-middle">
                          <input 
                            type="checkbox" 
                            className="w-5 h-5 text-blue-600 rounded border-slate-300 focus:ring-blue-500 cursor-pointer" 
                            checked={checkedMembers.has(m.id)}
                            onChange={() => handleAttendanceChange(m.id)}
                          />
                        </td>
                        <td className="px-5 py-3 align-middle">
                          <div className="flex items-center gap-3">
                            <input type="range" min="0" max="100" className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600" value={tempScores[m.id] ?? m.performance} onChange={(e) => handleScoreChange(m.id, e.target.value)} />
                            <span className="text-lg font-bold text-slate-700 w-12 text-center">{(tempScores[m.id] ?? m.performance)}</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="mt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200/80">
                <div className="w-full md:flex-1">
                  <label className="block text-xs font-bold text-slate-500 mb-1.5">Catatan Tambahan (Opsional)</label>
                  <input type="text" value={assessmentNote} onChange={(e) => setAssessmentNote(e.target.value)} placeholder="Contoh: Tim bekerja sangat baik walau kurang SDM" className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500" />
                </div>
                <button onClick={submitAssessment} className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-bold transition-all shadow-md shadow-blue-500/30 hover:-translate-y-0.5">
                  <Save size={18} /> Simpan Penilaian & Absensi
                </button>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'manage_events' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white/60 backdrop-blur-lg p-6 rounded-2xl shadow-sm border border-slate-200/80">
              <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                 <table className="w-full">
                  <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                    <tr>
                      <th className="px-5 py-3 text-left">Nama Kegiatan</th>
                      <th className="px-5 py-3 text-left">Tanggal</th>
                      <th className="px-5 py-3 text-left">Tipe</th>
                      <th className="px-5 py-3 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {events.map(event => (
                      <tr key={event.id} className="hover:bg-blue-50/50 transition-colors">
                        <td className="px-5 py-4 align-middle font-bold text-slate-800">
                          {event.name}
                          {event.type === 'Tugas' && event.division && (
                            <span className="ml-2 text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">{event.division}</span>
                          )}
                        </td>
                        <td className="px-5 py-4 align-middle text-slate-600">{event.date}</td>
                        <td className="px-5 py-4 align-middle"><EventTypeBadge type={event.type} /></td>
                        <td className="px-5 py-4 align-middle">
                          <div className="flex justify-end gap-2">
                            <button onClick={() => handleOpenEventModal(event)} className="p-2 text-slate-500 hover:text-blue-600 rounded-md hover:bg-blue-100 transition-colors"><Edit size={16} /></button>
                            <button onClick={() => handleDeleteEvent(event.id)} className="p-2 text-slate-500 hover:text-rose-600 rounded-md hover:bg-rose-100 transition-colors"><Trash2 size={16} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                 </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'attendance_history' && (
           <div className="space-y-6 animate-fadeIn">
            <div className="bg-white/60 backdrop-blur-lg p-6 rounded-2xl shadow-sm border border-slate-200/80">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {events.map(event => (
                  <div key={event.id} className="bg-white p-4 rounded-xl border border-slate-200">
                    <p className="font-bold text-slate-800">{event.name}</p>
                    <p className="text-xs text-slate-500">{event.date} • {event.type}</p>
                    <button 
                      onClick={() => setViewingAttendanceEvent(event)}
                      className="w-full mt-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-bold hover:bg-blue-100 transition-colors"
                    >
                      Lihat Absensi
                    </button>
                  </div>
                ))}
              </div>
            </div>
           </div>
        )}

        </div>
      </main>

      <Modal isOpen={isMemberModalOpen} onClose={handleCloseMemberModal} title={editingMember ? "Edit Anggota" : "Tambah Anggota Baru"}>
        <form onSubmit={handleMemberSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5">Nama Lengkap</label>
            <input name="name" type="text" required className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition" placeholder="e.g. John Doe" value={memberForm.name} onChange={handleMemberFormChange} />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5">Divisi</label>
            <select name="division" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition bg-white" value={memberForm.division} onChange={handleMemberFormChange}>
              {DIVISI.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5">Jabatan</label>
            <select name="role" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition bg-white" value={memberForm.role} onChange={handleMemberFormChange}>
              <option value="Staff">Staff</option>
              <option value="Koordinator">Koordinator</option>
              <option value="Ketua">Ketua</option>
            </select>
          </div>
          <div className="pt-4 flex gap-3">
            <button type="button" onClick={handleCloseMemberModal} className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-600 font-bold rounded-lg hover:bg-slate-200 transition-colors">Batal</button>
            <button type="submit" className="flex-1 px-4 py-2.5 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 shadow-md shadow-blue-500/30 transition-all">Simpan</button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={!!selectedMemberDetail} onClose={() => setSelectedMemberDetail(null)} title="Detail Anggota">
        {selectedMemberDetail && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200/80">
               <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center text-slate-500 border-2 border-white shadow-md"><User size={32} /></div>
               <div className="flex-1">
                  <h4 className="text-xl font-bold text-slate-800">{selectedMemberDetail.name}</h4>
                  <p className="text-sm text-slate-500">{selectedMemberDetail.division} • {selectedMemberDetail.role}</p>
               </div>
               <div className="self-start sm:self-center"><Badge status={selectedMemberDetail.status} /></div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-white border border-slate-200/80 rounded-xl text-center"><p className="text-xs text-slate-500 font-bold uppercase">Kinerja</p><p className="text-2xl font-bold text-blue-600 mt-1">{selectedMemberDetail.performance}%</p></div>
              <div className="p-4 bg-white border border-slate-200/80 rounded-xl text-center"><p className="text-xs text-slate-500 font-bold uppercase">Kehadiran</p><p className="text-2xl font-bold text-slate-700 mt-1">{selectedMemberDetail.attendance}%</p></div>
            </div>

            <div>
              <h5 className="font-bold text-slate-800 mb-2">Riwayat Penilaian</h5>
              {selectedMemberDetail.history?.length > 0 ? (
                <div className="space-y-2.5 max-h-60 overflow-y-auto pr-2 -mr-2 no-scrollbar">
                  {selectedMemberDetail.history.map((h, idx) => (
                    <div key={idx} className="text-sm border-l-2 border-slate-200 pl-3 py-1 hover:border-blue-400">
                      <div className="flex justify-between"><span className="font-semibold text-slate-700">{h.event}</span><span className="font-mono text-slate-400 text-xs">{h.date}</span></div>
                      <div className="flex justify-between items-center mt-0.5">
                        <span className="text-slate-500 text-xs italic">"{h.note}"</span>
                        <span className={`font-bold text-sm ${h.score >= 80 ? 'text-green-600' : 'text-red-500'}`}>{h.score}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-sm text-slate-400 italic text-center py-6 bg-slate-50 rounded-lg">Belum ada riwayat.</div>
              )}
            </div>
            
            <div className="flex gap-3 pt-4 border-t border-slate-200/80">
                <button className="flex-1 px-4 py-2.5 bg-rose-50 text-rose-600 font-bold rounded-lg hover:bg-rose-100 transition-colors">Keluarkan</button>
                <button className="flex-1 px-4 py-2.5 bg-amber-50 text-amber-600 font-bold rounded-lg hover:bg-amber-100 transition-colors">Beri Peringatan</button>
            </div>
          </div>
        )}
      </Modal>

      <Modal isOpen={isEventModalOpen} onClose={handleCloseEventModal} title={editingEvent ? "Edit Kegiatan" : "Tambah Kegiatan Baru"}>
        <form onSubmit={handleEventSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5">Nama Kegiatan</label>
            <input name="name" type="text" required className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition" placeholder="e.g. Rapat Kerja" value={eventForm.name} onChange={handleEventFormChange} />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5">Tanggal</label>
            <input name="date" type="date" required className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition bg-white" value={eventForm.date} onChange={handleEventFormChange} />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5">Tipe</label>
            <select name="type" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition bg-white" value={eventForm.type} onChange={handleEventFormChange}>
              <option value="Proker">Proker</option>
              <option value="Rapat">Rapat</option>
              <option value="Internal">Internal</option>
              <option value="Tugas">Tugas</option>
            </select>
          </div>
          {eventForm.type === 'Tugas' && (
            <>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Tugas untuk Divisi</label>
                <select name="division" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition bg-white" value={eventForm.division || ''} onChange={handleEventFormChange}>
                  <option value="">Semua Divisi</option>
                  {DIVISI.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Keterangan Tugas</label>
                <textarea name="task_description" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition" placeholder="Jelaskan tugas yang perlu dilakukan..." value={eventForm.task_description || ''} onChange={handleEventFormChange} />
              </div>
            </>
          )}
          <div className="pt-4 flex gap-3">
            <button type="button" onClick={handleCloseEventModal} className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-600 font-bold rounded-lg hover:bg-slate-200 transition-colors">Batal</button>
            <button type="submit" className="flex-1 px-4 py-2.5 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 shadow-md shadow-blue-500/30 transition-all">Simpan</button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={!!viewingAttendanceEvent} onClose={() => setViewingAttendanceEvent(null)} title={`Absensi: ${viewingAttendanceEvent?.name}`}>
        {viewingAttendanceEvent && (
            <div className="grid grid-cols-2 gap-6">
                <div>
                    <h4 className="font-bold text-emerald-600 mb-2 border-b border-emerald-200 pb-1">Hadir</h4>
                    <ul className="space-y-2">
                        {members.filter(m => attendanceRecords.some(r => r.eventId === viewingAttendanceEvent.id && r.memberId === m.id))
                         .map(m => <li key={m.id} className="text-sm text-slate-700">{m.name}</li>)
                        }
                    </ul>
                </div>
                 <div>
                    <h4 className="font-bold text-rose-600 mb-2 border-b border-rose-200 pb-1">Tidak Hadir</h4>
                    <ul className="space-y-2">
                        {members.filter(m => !attendanceRecords.some(r => r.eventId === viewingAttendanceEvent.id && r.memberId === m.id))
                         .map(m => <li key={m.id} className="text-sm text-slate-500">{m.name}</li>)
                        }
                    </ul>
                </div>
            </div>
        )}
      </Modal>

    </div>
  );
}
