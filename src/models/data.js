export const DIVISI = ["BPH", "Humas", "Medkom", "KWU", "Ristek", "PSDM"];

export const INITIAL_MEMBERS = [
  { id: 1, name: "Andi Saputra", division: "BPH", role: "Ketua Hima", attendance: 90, performance: 95, status: "Active", history: [{ date: "22/07/2024", event: "Rapat Kerja Awal", score: 95, note: "Presentasi yang bagus" }] },
  { id: 2, name: "Budi Santoso", division: "Ristek", role: "Staff", attendance: 45, performance: 60, status: "Warning", history: [] },
  { id: 3, name: "Citra Lestari", division: "Humas", role: "Staff", attendance: 85, performance: 88, status: "Active", history: [] },
  { id: 4, name: "Dewi Anggraeni", division: "Medkom", role: "Staff", attendance: 30, performance: 40, status: "Inactive", history: [] },
  { id: 5, name: "Eko Prasetyo", division: "KWU", role: "Koordinator", attendance: 95, performance: 92, status: "Active", history: [] },
  { id: 6, name: "Fajar Nugraha", division: "PSDM", role: "Staff", attendance: 100, performance: 98, status: "Active", history: [] },
  { id: 7, name: "Gita Pertiwi", division: "Ristek", role: "Staff", attendance: 70, performance: 75, status: "Active", history: [] },
  { id: 8, name: "Hendra Gunawan", division: "Medkom", role: "Staff", attendance: 60, performance: 65, status: "Warning", history: [] },
];

export const INITIAL_EVENTS = [
  { id: 1, name: "Rapat Kerja Awal", date: "2024-02-10", type: "Rapat" },
  { id: 2, name: "Webinar Nasional", date: "2024-03-15", type: "Proker" },
  { id: 3, name: "Gathering Anggota", date: "2024-04-01", type: "Internal" },
  { id: 4, name: "Malam Keakraban", date: "2024-05-20", type: "Internal" },
];

export const INITIAL_ATTENDANCE = [
    { eventId: 1, memberId: 1 }, { eventId: 1, memberId: 3 }, { eventId: 1, memberId: 5 }, { eventId: 1, memberId: 6 }, { eventId: 1, memberId: 7 },
    { eventId: 2, memberId: 1 }, { eventId: 2, memberId: 2 }, { eventId: 2, memberId: 3 }, { eventId: 2, memberId: 4 }, { eventId: 2, memberId: 5 }, { eventId: 2, memberId: 6 }, { eventId: 2, memberId: 7 }, { eventId: 2, memberId: 8 },
];
