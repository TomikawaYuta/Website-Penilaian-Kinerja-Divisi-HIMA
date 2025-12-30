import React from 'react';
import { Save } from 'lucide-react';
import { DIVISI } from '../../models/data.js';

const Assessment = ({
  events,
  selectedEventId,
  setSelectedEventId,
  selectedDivision,
  setSelectedDivision,
  isTaskForDivision,
  assessmentMembers,
  checkedMembers,
  handleAttendanceChange,
  tempScores,
  handleScoreChange,
  assessmentNote,
  setAssessmentNote,
  submitAssessment,
}) => {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-white/60 backdrop-blur-lg p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200/80">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-200/80 pb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Formulir Penilaian & Absensi
            </h2>
            <p className="text-slate-500 text-sm">
              Pilih kegiatan, beri nilai, dan centang kehadiran.
            </p>
          </div>
          <div className="w-full md:w-60">
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">
              Pilih Kegiatan
            </label>
            <select
              value={selectedEventId}
              onChange={(e) => setSelectedEventId(Number(e.target.value))}
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {events.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex gap-1.5 bg-slate-100 p-1.5 rounded-lg mb-4 w-full overflow-x-auto no-scrollbar">
          <button
            onClick={() => setSelectedDivision('All')}
            className={`px-3 py-1.5 rounded-md text-sm font-bold whitespace-nowrap transition-colors ${
              selectedDivision === 'All' && !isTaskForDivision
                ? 'bg-white text-slate-800 shadow-sm'
                : 'bg-transparent text-slate-500 hover:text-slate-800'
            } ${isTaskForDivision ? 'cursor-not-allowed text-slate-400' : ''}`}
            disabled={isTaskForDivision}
          >
            Semua Divisi
          </button>
          {DIVISI.map((d) => (
            <button
              key={d}
              onClick={() => setSelectedDivision(d)}
              className={`px-3 py-1.5 rounded-md text-sm font-bold whitespace-nowrap transition-colors ${
                selectedDivision === d && !isTaskForDivision
                  ? 'bg-white text-slate-800 shadow-sm'
                  : 'bg-transparent text-slate-500 hover:text-slate-800'
              } ${isTaskForDivision ? 'cursor-not-allowed text-slate-400' : ''}`}
              disabled={isTaskForDivision}
            >
              {d}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full">
            <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
              <tr>
                <th className="px-5 py-3 text-left">Nama Anggota</th>
                <th className="px-5 py-3 text-center">Kehadiran</th>
                <th className="px-5 py-3 text-left w-[300px]">
                  Skor Kinerja (0-100)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {assessmentMembers.map((m) => (
                <tr key={m.id} className="hover:bg-blue-50/50 transition-colors">
                  <td className="px-5 py-3 align-middle">
                    <div className="font-bold text-slate-800">{m.name}</div>
                    <div className="text-xs text-slate-500">{m.division}</div>
                  </td>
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
                      <input
                        type="range"
                        min="0"
                        max="100"
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                        value={tempScores[m.id] ?? m.performance}
                        onChange={(e) =>
                          handleScoreChange(m.id, e.target.value)
                        }
                      />
                      <span className="text-lg font-bold text-slate-700 w-12 text-center">
                        {tempScores[m.id] ?? m.performance}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200/80">
          <div className="w-full md:flex-1">
            <label className="block text-xs font-bold text-slate-500 mb-1.5">
              Catatan Tambahan (Opsional)
            </label>
            <input
              type="text"
              value={assessmentNote}
              onChange={(e) => setAssessmentNote(e.target.value)}
              placeholder="Contoh: Tim bekerja sangat baik walau kurang SDM"
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>
          <button
            onClick={submitAssessment}
            className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-bold transition-all shadow-md shadow-blue-500/30 hover:-translate-y-0.5"
          >
            <Save size={18} /> Simpan Penilaian & Absensi
          </button>
        </div>
      </div>
    </div>
  );
};

export default Assessment;
