import React from 'react';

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

export default Card;
