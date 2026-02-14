
import React from 'react';
import { 
  Smile, 
  Stethoscope, 
  ShieldCheck, 
  Clock, 
  Calendar, 
  User as UserIcon, 
  MapPin, 
  Phone, 
  Instagram, 
  Mail 
} from 'lucide-react';

export const CLINIC_INFO = {
  name: 'Dental Solutions',
  doctor: 'Dra. Hiorrany Holanda',
  cro: '12344',
  specialty: 'Especialista em Ortodontia',
  address: 'Rua Floriano Peixoto, 352 – Iguatu – CE – Brasil',
  phone: '+55 88 99839-2563',
  whatsapp: '5588998392563',
  email: 'hiorranyholanda@hotmail.com',
  instagram: 'dra.hiorrany_holanda',
  workingHours: 'Segunda a Sábado, 08:00 - 12:00 e 14:00 - 18:00'
};

export const TREATMENTS = [
  { id: 'CLEANING', label: 'Limpeza', icon: <Smile className="w-5 h-5 text-blue-500" /> },
  { id: 'BRACES_INSTALL', label: 'Colocação de Aparelho', icon: <ShieldCheck className="w-5 h-5 text-blue-500" /> },
  { id: 'BRACES_MAINTENANCE', label: 'Manutenção de Aparelho', icon: <Clock className="w-5 h-5 text-blue-500" /> },
  { id: 'WHITENING', label: 'Clareamento', icon: <Smile className="w-5 h-5 text-blue-500" /> },
  { id: 'EVALUATION', label: 'Avaliação', icon: <Stethoscope className="w-5 h-5 text-blue-500" /> },
  { id: 'FIRST_CONSULT', label: 'Primeira Consulta', icon: <Calendar className="w-5 h-5 text-blue-500" /> },
  { id: 'URGENCY', label: 'Urgência', icon: <ShieldCheck className="w-5 h-5 text-red-500" /> },
  { id: 'DENTAL_CONSULT', label: 'Consulta Odontológica', icon: <UserIcon className="w-5 h-5 text-blue-500" /> },
];

export const TIME_SLOTS = [
  '08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'
];
