
import React from 'react';
import { CLINIC_INFO } from '../constants';
import { MapPin, Clock, Phone, Instagram, Mail, ShieldCheck, HeartPulse, Award } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16 space-y-20">
      {/* Clinic Intro */}
      <section className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="order-2 lg:order-1">
          <span className="text-blue-600 font-bold uppercase tracking-widest text-sm block mb-2">Excelência em Odontologia</span>
          <h1 className="text-4xl font-bold text-gray-900 mb-6">{CLINIC_INFO.name} — Iguatu, CE</h1>
          <p className="text-gray-600 leading-relaxed mb-8 text-lg">
            Nossa clínica nasceu do desejo da {CLINIC_INFO.doctor} de oferecer um atendimento odontológico de alto nível para a população do Centro-Sul cearense. Especializada em Ortodontia, nossa missão é aliar técnica de ponta com um atendimento humanizado, focado no bem-estar integral de cada paciente.
          </p>
          <div className="space-y-4">
             <div className="flex items-center gap-3 text-gray-700">
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600"><MapPin size={20} /></div>
                <span>{CLINIC_INFO.address}</span>
             </div>
             <div className="flex items-center gap-3 text-gray-700">
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600"><Clock size={20} /></div>
                <span>{CLINIC_INFO.workingHours}</span>
             </div>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <img src="https://picsum.photos/seed/dentaloffice/800/600" alt="Consultório Moderno" className="rounded-3xl shadow-2xl" />
        </div>
      </section>

      {/* Values */}
      <section className="grid md:grid-cols-3 gap-8">
         <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center group hover:bg-blue-600 transition-all duration-300">
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mx-auto mb-6 group-hover:bg-white/20 group-hover:text-white transition-colors"><ShieldCheck size={32} /></div>
            <h3 className="font-bold text-xl mb-4 text-gray-900 group-hover:text-white">Segurança</h3>
            <p className="text-gray-500 group-hover:text-blue-100">Rigorosos protocolos de esterilização e biossegurança em todos os procedimentos.</p>
         </div>
         <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center group hover:bg-blue-600 transition-all duration-300">
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mx-auto mb-6 group-hover:bg-white/20 group-hover:text-white transition-colors"><HeartPulse size={32} /></div>
            <h3 className="font-bold text-xl mb-4 text-gray-900 group-hover:text-white">Cuidado</h3>
            <p className="text-gray-500 group-hover:text-blue-100">Atendimento humanizado para que você se sinta confortável do início ao fim.</p>
         </div>
         <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center group hover:bg-blue-600 transition-all duration-300">
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mx-auto mb-6 group-hover:bg-white/20 group-hover:text-white transition-colors"><Award size={32} /></div>
            <h3 className="font-bold text-xl mb-4 text-gray-900 group-hover:text-white">Inovação</h3>
            <p className="text-gray-500 group-hover:text-blue-100">Equipamentos de última geração para diagnósticos precisos e tratamentos rápidos.</p>
         </div>
      </section>

      {/* Map Placeholder */}
      <section className="bg-gray-100 rounded-[2.5rem] overflow-hidden p-4 md:p-12">
        <div className="bg-white rounded-[2rem] shadow-xl overflow-hidden grid lg:grid-cols-3">
           <div className="p-8 lg:p-12 space-y-6">
              <h2 className="text-2xl font-bold">Venha nos Visitar</h2>
              <p className="text-gray-500">Estamos localizados no coração de Iguatu, prontos para receber você e sua família.</p>
              <div className="space-y-4">
                 <a href={`https://wa.me/${CLINIC_INFO.whatsapp}`} target="_blank" className="flex items-center gap-3 text-green-600 font-bold"><Phone size={20} /> WhatsApp</a>
                 <a href={`mailto:${CLINIC_INFO.email}`} className="flex items-center gap-3 text-blue-600 font-bold"><Mail size={20} /> Email Profissional</a>
                 <a href={`https://instagram.com/${CLINIC_INFO.instagram}`} target="_blank" className="flex items-center gap-3 text-pink-500 font-bold"><Instagram size={20} /> Instagram</a>
              </div>
           </div>
           <div className="lg:col-span-2 h-[400px] bg-blue-50 flex items-center justify-center text-blue-300 font-bold italic relative">
             <img src="https://picsum.photos/seed/mapiguatu/1200/800" className="w-full h-full object-cover grayscale opacity-30" />
             <div className="absolute inset-0 flex flex-col items-center justify-center bg-blue-900/40 text-white p-6 text-center">
                <MapPin size={48} className="mb-4 animate-bounce" />
                <p className="text-xl font-bold mb-2">{CLINIC_INFO.address}</p>
                <p className="text-sm opacity-80">Mapa interativo carregando...</p>
             </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
