
export enum UserRole {
  PATIENT = 'PATIENT',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  name: string;
  cpf: string;
  dob: string;
  phone: string;
  email: string;
  role: UserRole;
  password?: string;
}

export enum TreatmentType {
  CLEANING = 'Limpeza',
  BRACES_INSTALL = 'Colocação de Aparelho',
  BRACES_MAINTENANCE = 'Manutenção de Aparelho',
  WHITENING = 'Clareamento',
  EVALUATION = 'Avaliação',
  FIRST_CONSULT = 'Primeira Consulta',
  URGENCY = 'Urgência',
  DENTAL_CONSULT = 'Consulta Odontológica'
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  treatmentType: TreatmentType;
  date: string; // ISO format
  time: string; // HH:mm format
  status: 'PENDING' | 'CONFIRMED' | 'ATTENDED' | 'CANCELLED';
  clinicalNotes?: string;
  results?: string;
  nextRecommendation?: string;
}

export interface DashboardStats {
  dailyAppointments: number;
  byType: Record<string, number>;
  totalPatients: number;
  newPatients: number;
}
