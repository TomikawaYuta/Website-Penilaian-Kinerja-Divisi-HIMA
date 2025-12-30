import React from 'react';
import { Users, TrendingUp, UserX, AlertCircle, Award, BarChart3 } from 'lucide-react';
import Card from '../components/Card';
import { DIVISI } from '../../models/data.js';

const Dashboard = ({ members, stats }) => {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card
          title="Total Anggota"
          value={stats.total}
          subtext={`${stats.active} Aktif`}
          icon={Users}
          colorClass="text-blue-600"
        />
        <Card
          title="Kinerja"
          value={`${stats.avgPerformance}%`}
          subtext="Rata-rata"
          icon={TrendingUp}
          colorClass="text-emerald-600"
        />
        <Card
          title="Zona Bahaya"
          value={stats.inactive}
          subtext="Butuh Penanganan"
          icon={UserX}
          colorClass="text-rose-600"
        />
        <Card
          title="Zona Pantau"
          value={stats.warning}
          subtext="Perlu Motivasi"
          icon={AlertCircle}
          colorClass="text-amber-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white/60 backdrop-blur-lg p-6 rounded-2xl shadow-sm border border-slate-200/80 lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-800">
                Kinerja Per Divisi
              </h3>
              <p className="text-sm text-slate-500">
                Rata-rata skor kinerja anggota.
              </p>
            </div>
            <div className="p-2 bg-slate-100 rounded-lg text-slate-400">
              <BarChart3 size={20} />
            </div>
          </div>
          <div className="space-y-4">
            {DIVISI.map((div) => {
              const divMembers = members.filter((m) => m.division === div);
              const avg =
                divMembers.length > 0
                  ? divMembers.reduce((acc, m) => acc + m.performance, 0) /
                    divMembers.length
                  : 0;
              const gradientClass =
                avg >= 80
                  ? 'from-emerald-400 to-green-500'
                  : avg > 60
                  ? 'from-amber-400 to-yellow-500'
                  : 'from-rose-500 to-red-600';
              return (
                <div key={div}>
                  <div className="flex justify-between text-sm font-medium mb-1.5">
                    <span className="text-slate-700 font-semibold">{div}</span>
                    <span className="text-slate-500 font-bold">
                      {avg.toFixed(0)}%
                    </span>
                  </div>
                  <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-1000 ease-out bg-gradient-to-r ${gradientClass}`}
                      style={{ width: `${avg}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl shadow-lg text-white">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold">Top 3 Fungsionaris</h3>
              <p className="text-slate-400 text-sm">Kinerja Tertinggi</p>
            </div>
            <Award className="text-yellow-400" size={28} />
          </div>
          <div className="space-y-3">
            {[...members]
              .sort((a, b) => b.performance - a.performance)
              .slice(0, 3)
              .map((m, idx) => (
                <div
                  key={m.id}
                  className="flex items-center gap-3 bg-white/5 p-2.5 rounded-lg border border-white/10"
                >
                  <div className="w-8 h-8 rounded-md bg-slate-700 text-white flex items-center justify-center font-bold text-sm">
                    {idx + 1}
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-sm truncate">{m.name}</p>
                    <p className="text-xs text-slate-400">{m.division}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-emerald-400">
                      {m.performance}%
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
