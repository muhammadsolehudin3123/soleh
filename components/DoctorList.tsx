import React from 'react';
import { Star, Clock, Phone } from 'lucide-react';
import { Doctor } from '../types';

const MOCK_DOCTORS: Doctor[] = [
  { id: 'D01', name: 'dr. Andi Wijaya, Sp.PD', specialty: 'Penyakit Dalam', available: true, patientsCount: 12 },
  { id: 'D02', name: 'dr. Siti Nurhaliza, Sp.A', specialty: 'Anak', available: false, patientsCount: 8 },
  { id: 'D03', name: 'dr. Budi Gunawan, Sp.OT', specialty: 'Ortopedi', available: true, patientsCount: 5 },
  { id: 'D04', name: 'dr. Ratna Sari, Sp.M', specialty: 'Mata', available: true, patientsCount: 15 },
  { id: 'D05', name: 'dr. Eko Prasetyo, Sp.JP', specialty: 'Jantung', available: false, patientsCount: 3 },
  { id: 'D06', name: 'dr. Linda Kusuma, Sp.KK', specialty: 'Kulit & Kelamin', available: true, patientsCount: 9 },
];

const DoctorList: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Jadwal Dokter</h2>
          <p className="text-slate-500 text-sm">Tim medis profesional Soleh RSU</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_DOCTORS.map((doc) => (
          <div key={doc.id} className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center text-lg font-bold text-slate-600">
                  {doc.name.substring(4, 6)}
                </div>
                <div className="ml-3">
                  <h3 className="font-semibold text-slate-800">{doc.name}</h3>
                  <p className="text-sm text-teal-600">{doc.specialty}</p>
                </div>
              </div>
              <span className={`w-3 h-3 rounded-full ${doc.available ? 'bg-green-500' : 'bg-red-400'} ring-2 ring-white`}></span>
            </div>

            <div className="space-y-3">
              <div className="flex items-center text-sm text-slate-500">
                <Clock size={16} className="mr-2" />
                <span>{doc.available ? 'Praktek Sekarang' : 'Tidak Praktek'}</span>
              </div>
              <div className="flex items-center text-sm text-slate-500">
                <Star size={16} className="mr-2 text-yellow-400" />
                <span>4.8 (120 Ulasan)</span>
              </div>
               <div className="flex items-center text-sm text-slate-500">
                <Phone size={16} className="mr-2" />
                <span>Ext. {100 + parseInt(doc.id.replace('D', ''))}</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-50 flex items-center justify-between">
              <span className="text-xs font-medium bg-slate-100 text-slate-600 px-2 py-1 rounded">
                {doc.patientsCount} Pasien antri
              </span>
              <button className="text-sm font-medium text-teal-600 hover:text-teal-700">
                Lihat Jadwal
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoctorList;