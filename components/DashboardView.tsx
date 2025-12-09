import React from 'react';
import { Users, Calendar, Activity, DollarSign, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const data = [
  { name: 'Sen', patients: 45, emergency: 10 },
  { name: 'Sel', patients: 52, emergency: 12 },
  { name: 'Rab', patients: 38, emergency: 5 },
  { name: 'Kam', patients: 65, emergency: 15 },
  { name: 'Jum', patients: 48, emergency: 8 },
  { name: 'Sab', patients: 25, emergency: 20 },
  { name: 'Min', patients: 15, emergency: 25 },
];

const DashboardView: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Stat Cards */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-100 flex items-center">
          <div className="p-3 rounded-full bg-blue-100 text-blue-600">
            <Users size={24} />
          </div>
          <div className="ml-4">
            <p className="text-sm text-slate-500">Total Pasien</p>
            <h3 className="text-2xl font-bold text-slate-800">1,284</h3>
            <p className="text-xs text-green-500 flex items-center mt-1">
              <TrendingUp size={12} className="mr-1" /> +12% bulan ini
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-100 flex items-center">
          <div className="p-3 rounded-full bg-teal-100 text-teal-600">
            <Calendar size={24} />
          </div>
          <div className="ml-4">
            <p className="text-sm text-slate-500">Janji Temu Hari Ini</p>
            <h3 className="text-2xl font-bold text-slate-800">42</h3>
            <p className="text-xs text-slate-400 mt-1">8 Dokter Aktif</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-100 flex items-center">
          <div className="p-3 rounded-full bg-rose-100 text-rose-600">
            <Activity size={24} />
          </div>
          <div className="ml-4">
            <p className="text-sm text-slate-500">IGD / Darurat</p>
            <h3 className="text-2xl font-bold text-slate-800">5</h3>
            <p className="text-xs text-rose-500 mt-1">Kapasitas 60%</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-100 flex items-center">
          <div className="p-3 rounded-full bg-amber-100 text-amber-600">
            <DollarSign size={24} />
          </div>
          <div className="ml-4">
            <p className="text-sm text-slate-500">Pendapatan (Bln)</p>
            <h3 className="text-2xl font-bold text-slate-800">Rp 450jt</h3>
            <p className="text-xs text-green-500 mt-1">+5% vs lalu</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Statistik Kunjungan Mingguan</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{fontSize: 12}} />
                <YAxis tick={{fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} 
                />
                <Bar dataKey="patients" name="Rawat Jalan" fill="#0d9488" radius={[4, 4, 0, 0]} />
                <Bar dataKey="emergency" name="IGD" fill="#f43f5e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Tren Okupansi Kamar</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{fontSize: 12}} />
                <YAxis tick={{fontSize: 12}} />
                <Tooltip />
                <Line type="monotone" dataKey="patients" stroke="#2563eb" strokeWidth={3} dot={{r: 4}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="font-semibold text-slate-800">Aktivitas Terkini</h3>
        </div>
        <div className="divide-y divide-slate-100">
          {[1, 2, 3].map((i) => (
            <div key={i} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50">
              <div className="flex items-center">
                <div className="w-2 h-2 rounded-full bg-green-500 mr-3"></div>
                <div>
                  <p className="text-sm font-medium text-slate-800">Pendaftaran Pasien Baru</p>
                  <p className="text-xs text-slate-500">Budi Santoso terdaftar di Poli Umum</p>
                </div>
              </div>
              <span className="text-xs text-slate-400">{i * 15} menit lalu</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardView;