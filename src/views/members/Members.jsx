import React from 'react';
import { Search, User, Edit, Trash2 } from 'lucide-react';
import Badge from '../components/Badge';
import { DIVISI } from '../../models/data.js';

const Members = ({
  members,
  handleOpenMemberModal,
  setSelectedMemberDetail,
  handleDeleteMember,
  selectedDivision,
  setSelectedDivision,
}) => {
  const filteredMembers =
    selectedDivision === 'All'
      ? members
      : members.filter((member) => member.division === selectedDivision);

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col lg:flex-row justify-between items-center gap-3 bg-white/70 backdrop-blur-sm p-3 rounded-xl shadow-sm border border-slate-200/80 sticky top-20 md:top-2 z-10">
        <div className="flex gap-1.5 bg-slate-100 p-1.5 rounded-lg">
          <button
            onClick={() => setSelectedDivision('All')}
            className={`px-3 py-1.5 rounded-md text-sm font-bold whitespace-nowrap transition-colors ${
              selectedDivision === 'All'
                ? 'bg-white text-slate-800 shadow-sm'
                : 'bg-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Semua Divisi
          </button>
          {DIVISI.map((d) => (
            <button
              key={d}
              onClick={() => setSelectedDivision(d)}
              className={`px-3 py-1.5 rounded-md text-sm font-bold whitespace-nowrap transition-colors ${
                selectedDivision === d
                  ? 'bg-white text-slate-800 shadow-sm'
                  : 'bg-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:w-64">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            size={18}
          />
          <input
            type="text"
            placeholder="Cari nama anggota..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filteredMembers.map((member) => (
          <div
            key={member.id}
            className="group bg-white/60 backdrop-blur-lg p-5 rounded-2xl shadow-sm border border-slate-200/80 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-slate-100 flex items-center justify-center border-2 border-white shadow-sm">
                  <User size={20} className="text-slate-500" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">{member.name}</h4>
                  <p className="text-xs font-medium text-slate-500">
                    {member.division} • {member.role}
                  </p>
                </div>
              </div>
              <Badge status={member.status} />
            </div>
            <div className="space-y-3 py-2">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-500">Kehadiran</span>
                  <span className="text-slate-700">{member.attendance}%</span>
                </div>
                <div className="h-2 bg-slate-200/70 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500 rounded-full"
                    style={{ width: `${member.attendance}%` }}
                  ></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-500">Kinerja</span>
                  <span
                    className={`${
                      member.performance < 60
                        ? 'text-rose-600'
                        : 'text-emerald-600'
                    }`}
                  >
                    {member.performance}%
                  </span>
                </div>
                <div className="h-2 bg-slate-200/70 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      member.performance < 60 ? 'bg-rose-500' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${member.performance}%` }}
                  ></div>
                </div>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100 flex gap-2">
              <button
                onClick={() => handleOpenMemberModal(member)}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm font-bold bg-slate-100 text-slate-600 rounded-lg hover:bg-blue-100 hover:text-blue-600 transition-colors"
              >
                <Edit size={14} />
                Edit
              </button>
              <button
                onClick={() => setSelectedMemberDetail(member)}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm font-bold bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition-colors"
              >
                Detail
              </button>
              <button
                onClick={() => handleDeleteMember(member.id)}
                className="p-2 text-slate-500 hover:text-rose-600 rounded-md hover:bg-rose-100 transition-colors"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Members;
