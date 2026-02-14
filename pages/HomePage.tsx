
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
  // Fix: Added missing icons used in the page
  Smile,
  Phone
} from 'lucide-react';
import { CLINIC_INFO } from '../constants';
import { User as UserType, UserRole } from '../types';

interface Props {
  currentUser: UserType | null;
}

const HomePage: React.FC<Props> = ({ currentUser }) => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[500px] overflow-hidden">
        <img 
          src="https://picsum.photos/seed/dental1/1600/900" 
          alt="Clínica Odontológica" 
          className="w-full h-full object-cover brightness-[0.4]"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">Sorriso Saudável,<br/>Vida Feliz.</h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl">
            Sua saúde bucal em mãos de quem entende. Agende agora sua avaliação com a Dra. Hiorrany Holanda em Iguatu.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
            <Link to="/scheduling" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2">
              <Calendar size={20} /> Agendar Consulta
            </Link>
            {!currentUser && (
              <Link to="/login" className="flex-1 bg-white hover:bg-gray-100 text-gray-900 font-bold py-4 px-8 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2">
                <User size={20} /> Área do Paciente
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Profile Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-64 h-64 bg-blue-100 rounded-2xl -z-10"></div>
            <img 
              src="https://picsum.photos/seed/doctor/600/600" 
              alt="Dra. Hiorrany Holanda" 
              className="rounded-2xl shadow-2xl w-full"
            />
          </div>
          <div>
            <span className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-2 block">Conheça a especialista</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{CLINIC_INFO.doctor}</h2>
            <p className="text-gray-500 mb-2 font-medium">{CLINIC_INFO.specialty} — CRO {CLINIC_INFO.cro}</p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Com anos de experiência em ortodontia e estética dental, a Dra. Hiorrany Holanda dedica-se a transformar vidas através do sorriso. Na Dental Solutions, utilizamos as tecnologias mais modernas para garantir um tratamento seguro, confortável e com resultados surpreendentes.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 rounded-xl">
                <ShieldCheck className="text-blue-600 mb-2" />
                <h4 className="font-bold text-gray-900">Ética e Segurança</h4>
                <p className="text-sm text-gray-500">Protocolos rigorosos de biossegurança.</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl">
                <Smile className="text-blue-600 mb-2" />
                <h4 className="font-bold text-gray-900">Humanização</h4>
                <p className="text-sm text-gray-500">Atendimento acolhedor e personalizado.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shortcuts */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link to="/about" className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Info size={24} />
              </div>
              <h3 className="font-bold text-lg mb-2">Sobre a Clínica</h3>
              <p className="text-gray-500 text-sm mb-4">Conheça nossa estrutura e missão em Iguatu.</p>
              <span className="text-blue-600 font-semibold text-sm flex items-center gap-1 group-hover:translate-x-1 transition-transform">Ver mais <ArrowRight size={14} /></span>
            </Link>

            <a href={`https://wa.me/${CLINIC_INFO.whatsapp}`} target="_blank" className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-green-600 mb-4 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <Phone size={24} />
              </div>
              <h3 className="font-bold text-lg mb-2">Contato</h3>
              <p className="text-gray-500 text-sm mb-4">Fale conosco pelo WhatsApp ou Telefone.</p>
              <span className="text-green-600 font-semibold text-sm flex items-center gap-1 group-hover:translate-x-1 transition-transform">Chamar agora <ArrowRight size={14} /></span>
            </a>

            <Link to="/scheduling" className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Calendar size={24} />
              </div>
              <h3 className="font-bold text-lg mb-2">Agendamento</h3>
              <p className="text-gray-500 text-sm mb-4">Escolha seu horário de forma rápida e segura.</p>
              <span className="text-blue-600 font-semibold text-sm flex items-center gap-1 group-hover:translate-x-1 transition-transform">Agendar <ArrowRight size={14} /></span>
            </Link>

            {currentUser?.role === UserRole.ADMIN && (
              <Link to="/admin" className="bg-blue-50 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow group border border-blue-100">
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white mb-4">
                  <LayoutDashboard size={24} />
                </div>
                <h3 className="font-bold text-lg mb-2">Área Admin</h3>
                <p className="text-blue-700 text-sm mb-4">Gerencie a agenda e os pacientes.</p>
                <span className="text-blue-600 font-semibold text-sm flex items-center gap-1 group-hover:translate-x-1 transition-transform">Entrar <ArrowRight size={14} /></span>
              </Link>
            )}
            
            {!currentUser && (
              <Link to="/login" className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow group">
                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600 mb-4 group-hover:bg-gray-600 group-hover:text-white transition-colors">
                  <User size={24} />
                </div>
                <h3 className="font-bold text-lg mb-2">Paciente</h3>
                <p className="text-gray-500 text-sm mb-4">Acesse seu histórico e agendamentos.</p>
                <span className="text-gray-600 font-semibold text-sm flex items-center gap-1 group-hover:translate-x-1 transition-transform">Fazer Login <ArrowRight size={14} /></span>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Location Bar */}
      <section className="bg-blue-600 text-white py-4 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-12 whitespace-nowrap">
          <div className="flex items-center gap-2"><MapPin size={18} /> {CLINIC_INFO.address}</div>
          <div className="flex items-center gap-2"><Instagram size={18} /> @{CLINIC_INFO.instagram}</div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
