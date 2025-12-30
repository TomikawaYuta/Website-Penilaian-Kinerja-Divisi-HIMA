import React from 'react';

const AttendanceHistory = ({ events, setViewingAttendanceEvent }) => {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-white/60 backdrop-blur-lg p-6 rounded-2xl shadow-sm border border-slate-200/80">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {events.map((event) => (
            <div
              key={event.id}
              className="bg-white p-4 rounded-xl border border-slate-200"
            >
              <p className="font-bold text-slate-800">{event.name}</p>
              <p className="text-xs text-slate-500">
                {event.date} • {event.type}
              </p>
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
  );
};

export default AttendanceHistory;
