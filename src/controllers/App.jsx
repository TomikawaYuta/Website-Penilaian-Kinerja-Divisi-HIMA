import React, { useState, useMemo, useEffect, Suspense } from 'react';
import { DIVISI, INITIAL_MEMBERS, INITIAL_EVENTS, INITIAL_ATTENDANCE } from '../models/data.js';
import { 
  Users, 
  Plus,
  Save,
  X,
  Menu,
  Edit,
  Trash2,
} from 'lucide-react';

import Sidebar from '../views/components/Sidebar.jsx';
import Badge from '../views/components/Badge.jsx';
import Modal from '../views/components/Modal.jsx';
const Dashboard = React.lazy(() => import('../views/dashboard/Dashboard.jsx'));
const Members = React.lazy(() => import('../views/members/Members.jsx'));
const Assessment = React.lazy(() => import('../views/assessment/Assessment.jsx'));
const ManageEvents = React.lazy(() => import('../views/manage_events/ManageEvents.jsx'));
const AttendanceHistory = React.lazy(() => import('../views/attendance_history/AttendanceHistory.jsx'));


import LoginPage from '../views/LoginPage.jsx';

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [members, setMembers] = useState(INITIAL_MEMBERS);
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [attendanceRecords, setAttendanceRecords] = useState(INITIAL_ATTENDANCE);
  const [loggedInUser, setLoggedInUser] = useState(null);

  const handleLogin = (user) => {
    localStorage.setItem('loggedInUser', JSON.stringify(user));
    setLoggedInUser(user);
  };

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser');
    setLoggedInUser(null);
  };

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
    const storedUser = localStorage.getItem('loggedInUser');
    if (storedUser) {
      setLoggedInUser(JSON.parse(storedUser));
    }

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



  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard members={members} stats={stats} />;
      case 'members':
        return (
          <Members
            members={members}
            handleOpenMemberModal={handleOpenMemberModal}
            setSelectedMemberDetail={setSelectedMemberDetail}
            handleDeleteMember={handleDeleteMember}
            selectedDivision={selectedDivision}
            setSelectedDivision={setSelectedDivision}
          />
        );
      case 'assessment':
        return (
          <Assessment
            events={events}
            selectedEventId={selectedEventId}
            setSelectedEventId={setSelectedEventId}
            selectedDivision={selectedDivision}
            setSelectedDivision={setSelectedDivision}
            isTaskForDivision={isTaskForDivision}
            assessmentMembers={assessmentMembers}
            checkedMembers={checkedMembers}
            handleAttendanceChange={handleAttendanceChange}
            tempScores={tempScores}
            handleScoreChange={handleScoreChange}
            assessmentNote={assessmentNote}
            setAssessmentNote={setAssessmentNote}
            submitAssessment={submitAssessment}
          />
        );
      case 'manage_events':
        return (
          <ManageEvents
            events={events}
            handleOpenEventModal={handleOpenEventModal}
            handleDeleteEvent={handleDeleteEvent}
          />
        );
      case 'attendance_history':
        return (
          <AttendanceHistory
            events={events}
            setViewingAttendanceEvent={setViewingAttendanceEvent}
          />
        );
      default:
        return null;
    }
  };

  if (!loggedInUser) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="flex min-h-screen font-sans text-slate-900 antialiased" style={{ backgroundImage: 'radial-gradient(circle at 15% 50%, rgba(219, 234, 254, 0.4), transparent 20%), radial-gradient(circle at 85% 30%, rgba(209, 250, 229, 0.4), transparent 25%)' }}>
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        user={loggedInUser}
        onLogout={handleLogout}
      />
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
          <Suspense fallback={<div>Loading...</div>}>
            {renderContent()}
          </Suspense>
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
               <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center text-slate-500 border-2 border-white shadow-md"><Users size={32} /></div>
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
