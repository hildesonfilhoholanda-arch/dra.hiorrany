
import React from 'react';
import { 
  Smile, 
  Stethoscope, 
  ShieldCheck, 
  Clock, 
  Calendar, 
  User as UserIcon, 
  Star,
  MessageCircle,
  ShieldAlert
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
  workingHours: 'Segunda a Sábado, 08:00 - 18:00'
};

export const TREATMENTS = [
  { id: 'CLEANING', label: 'Limpeza', icon: <Smile className="w-5 h-5 text-blue-500" />, desc: 'Remoção de tártaro e polimento.' },
  { id: 'BRACES_INSTALL', label: 'Aparelho', icon: <ShieldCheck className="w-5 h-5 text-blue-500" />, desc: 'Instalação de aparelhos fixos/móveis.' },
  { id: 'BRACES_MAINTENANCE', label: 'Manutenção', icon: <Clock className="w-5 h-5 text-blue-500" />, desc: 'Ajustes periódicos do aparelho.' },
  { id: 'WHITENING', label: 'Clareamento', icon: <Smile className="w-5 h-5 text-blue-500" />, desc: 'Procedimento para dentes mais brancos.' },
  { id: 'EVALUATION', label: 'Avaliação', icon: <Stethoscope className="w-5 h-5 text-blue-500" />, desc: 'Check-up completo da saúde bucal.' },
  { id: 'URGENCY', label: 'Urgência', icon: <ShieldAlert className="w-5 h-5 text-red-500" />, desc: 'Dor aguda ou traumas dentários.' },
];

export const TESTIMONIALS = [
  { name: 'Ricardo Santos', text: 'Melhor atendimento de Iguatu. Dra Hiorrany é super paciente.', stars: 5 },
  { name: 'Maria Oliveira', text: 'Minha filha adora ir na clínica. O ambiente é muito acolhedor.', stars: 5 },
  { name: 'Carlos Lima', text: 'Finalmente encontrei uma dentista que resolveu meu problema de oclusão.', stars: 5 },
];

export const FAQS = [
  { q: 'Vocês aceitam convênio?', a: 'Trabalhamos com os principais convênios da região e reembolsos.' },
  { q: 'Como funciona o parcelamento?', a: 'Parcelamos no cartão de crédito em até 12x sem juros.' },
  { q: 'Onde fica a clínica?', a: 'Estamos no centro de Iguatu, na Rua Floriano Peixoto, 352.' },
];

export const TIME_SLOTS = [
  '08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'
];
