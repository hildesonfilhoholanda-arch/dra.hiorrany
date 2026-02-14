
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, 
  Info, 
  User, 
  ShieldCheck, 
  MapPin, 
  Instagram, 
  LayoutDashboard,
  ArrowRight,
  Smile,
  Phone,
  Star,
  ChevronDown,
  MessageCircle
} from 'lucide-react';
import { CLINIC_INFO, TESTIMONIALS, FAQS } from '../constants';
import { User as UserType, UserRole } from '../types';

interface Props {
  currentUser: UserType | null;
}

const HomePage: React.FC<Props> = ({ currentUser }) => {
  return (
    <div className="flex flex-col animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-[650px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1629909608135-ca40f353686e?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover"
            alt="Clínica"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-900/40"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 w-full text-white">
          <div className="max-w-2xl">
            <span className="inline-block bg-blue-500/20 backdrop-blur-md px-4 py-1 rounded-full text-sm font-bold text-blue-200 mb-6 uppercase tracking-widest">
              Referência em Iguatu
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
              Seu melhor <br/><span className="text-blue-400 text-shadow-glow">sorriso</span> começa aqui.
            </h1>
            <p className="text-xl text-gray-200 mb-10 leading-relaxed">
              Equipe especializada, tecnologia de ponta e o carinho que você merece. Agende sua consulta em menos de 2 minutos.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/scheduling" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-10 rounded-2xl transition-all shadow-xl hover:scale-105 active:scale-95 flex items-center justify-center gap-2">
                <Calendar size={20} /> Agendar Agora
              </Link>
              {!currentUser && (
                <Link to="/login" className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 font-bold py-4 px-10 rounded-2xl transition-all flex items-center justify-center gap-2">
                  <User size={20} /> Área do Paciente
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white py-12 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-2 gap-8 text-center">
          <div>
            <p className="text-3xl font-black text-blue-600">5k+</p>
            <p className="text-sm text-gray-500 font-medium">Pacientes Felizes</p>
          </div>
          <div>
            <p className="text-3xl font-black text-blue-600">Iguatu</p>
            <p className="text-sm text-gray-500 font-medium">Unidade Central</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-blue-100 rounded-3xl -z-10 animate-pulse"></div>
            <img 
              src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800" 
              alt="Dra. Hiorrany" 
              className="rounded-[2.5rem] shadow-2xl w-full rotate-2 hover:rotate-0 transition-transform duration-500"
            />
          </div>
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">{CLINIC_INFO.doctor}</h2>
            <p className="text-blue-600 font-bold mb-4 uppercase tracking-widest text-sm">{CLINIC_INFO.specialty}</p>
            <p className="text-gray-600 leading-relaxed text-lg mb-8">
              "Acredito que um sorriso saudável pode mudar a autoestima de uma pessoa. Meu compromisso é oferecer tratamentos de alta precisão com o toque humano necessário para Iguatu."
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center"><Smile size={14}/></div>
                <span className="font-semibold text-gray-700">Graduada pelo Centro Universitário Unileão</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center"><Smile size={14}/></div>
                <span className="font-semibold text-gray-700">Especialista em Ortodontia e Estética</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-16">O que nossos pacientes dizem</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="bg-gray-50 p-8 rounded-3xl border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="flex gap-1 mb-4 text-yellow-400">
                  {[...Array(t.stars)].map((_, s) => <Star key={s} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-600 mb-6 italic">"{t.text}"</p>
                <p className="font-bold text-gray-900">{t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">Dúvidas Frequentes</h2>
          <div className="space-y-4 text-left">
            {FAQS.map((faq, i) => (
              <details key={i} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden transition-all">
                <summary className="p-6 cursor-pointer font-bold text-gray-800 flex justify-between items-center list-none">
                  {faq.q}
                  <ChevronDown size={20} className="group-open:rotate-180 transition-transform" />
                </summary>
                <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-50 pt-4">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Floating WhatsApp */}
      <a 
        href={`https://wa.me/${CLINIC_INFO.whatsapp}`} 
        target="_blank" 
        className="fixed bottom-8 right-8 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all z-50 flex items-center justify-center"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
};

export default HomePage;
