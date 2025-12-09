import React, { useState } from 'react';
import { Search, Plus, Filter, MoreHorizontal, FileText } from 'lucide-react';
import { Patient } from '../types';

const MOCK_PATIENTS: Patient[] = [
  { id: 'RM-001', name: 'Siti Aminah', age: 45, gender: 'Perempuan', diagnosis: 'Hipertensi', admissionDate: '2023-10-25', status: 'Rawat Jalan' },
  { id: 'RM-002', name: 'Budi Santoso', age: 32, gender: 'Laki-laki', diagnosis: 'Fraktur Tibia', admissionDate: '2023-10-24', status: 'Rawat Inap', room: 'Melati 301' },
  { id: 'RM-003', name: 'Dewi Lestari', age: 28, gender: 'Perempuan', diagnosis: 'Influenza', admissionDate: '2023-10-26', status: 'Rawat Jalan' },
  { id: 'RM-004', name: 'Ahmad Dahlan', age: 55, gender: 'Laki-laki', diagnosis: 'Diabetes Tipe 2', admissionDate: '2023-10-20', status: 'Rawat Inap', room: 'Anggrek 102' },
  { id: 'RM-005', name: 'Rina Wati', age: 6, gender: 'Perempuan', diagnosis: 'Demam Berdarah', admissionDate: '2023-10-26', status: 'Rawat Inap', room: 'Anak 205' },
];

const PatientList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [patients, setPatients] = useState<Patient[]>(MOCK_PATIENTS);

  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Data Pasien</h2>
          <p className="text-slate-500 text-sm">Kelola data rekam medis pasien Soleh RSU</p>
        </div>
        <button className="flex items-center px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors shadow-sm">
          <Plus size={18} className="mr-2" />
          Pasien Baru
        </button>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Cari nama atau No. RM..." 
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="flex items-center px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50">
          <Filter size={18} className="mr-2" />
          Filter
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">No. RM</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Nama Pasien</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Usia/JK</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Diagnosis</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPatients.map((patient) => (
                <tr key={patient.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-teal-600">{patient.id}</td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-slate-900">{patient.name}</div>
                    <div className="text-xs text-slate-500">Masuk: {patient.admissionDate}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {patient.age} Th / {patient.gender === 'Laki-laki' ? 'L' : 'P'}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{patient.diagnosis}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      patient.status === 'Rawat Inap' 
                        ? 'bg-orange-100 text-orange-700' 
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {patient.status}
                    </span>
                    {patient.room && <div className="text-xs text-slate-400 mt-1">{patient.room}</div>}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-teal-600 p-1">
                      <FileText size={18} />
                    </button>
                    <button className="text-slate-400 hover:text-slate-600 p-1 ml-2">
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredPatients.length === 0 && (
          <div className="p-8 text-center text-slate-500">
            Data tidak ditemukan.
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientList;