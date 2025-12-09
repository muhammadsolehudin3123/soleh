export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Laki-laki' | 'Perempuan';
  diagnosis: string;
  admissionDate: string;
  status: 'Rawat Inap' | 'Rawat Jalan' | 'Sembuh';
  room?: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  available: boolean;
  patientsCount: number;
}

export interface Appointment {
  id: string;
  patientName: string;
  doctorName: string;
  date: string;
  time: string;
  status: 'Terjadwal' | 'Selesai' | 'Dibatalkan';
}

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  PATIENTS = 'PATIENTS',
  DOCTORS = 'DOCTORS',
  AI_ASSISTANT = 'AI_ASSISTANT'
}

export interface DashboardStats {
  totalPatients: number;
  availableDoctors: number;
  appointmentsToday: number;
  revenueMonthly: string;
}