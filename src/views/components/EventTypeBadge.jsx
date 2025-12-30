import React from 'react';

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

export default EventTypeBadge;
