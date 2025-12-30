import React from 'react';
import { Edit, Trash2 } from 'lucide-react';
import EventTypeBadge from '../components/EventTypeBadge';

const ManageEvents = ({ events, handleOpenEventModal, handleDeleteEvent }) => {
  return (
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
              {events.map((event) => (
                <tr
                  key={event.id}
                  className="hover:bg-blue-50/50 transition-colors"
                >
                  <td className="px-5 py-4 align-middle font-bold text-slate-800">
                    {event.name}
                    {event.type === 'Tugas' && event.division && (
                      <span className="ml-2 text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                        {event.division}
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-4 align-middle text-slate-600">
                    {event.date}
                  </td>
                  <td className="px-5 py-4 align-middle">
                    <EventTypeBadge type={event.type} />
                  </td>
                  <td className="px-5 py-4 align-middle">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => handleOpenEventModal(event)}
                        className="p-2 text-slate-500 hover:text-blue-600 rounded-md hover:bg-blue-100 transition-colors"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => handleDeleteEvent(event.id)}
                        className="p-2 text-slate-500 hover:text-rose-600 rounded-md hover:bg-rose-100 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageEvents;
