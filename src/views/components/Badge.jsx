import React from 'react';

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

export default Badge;
