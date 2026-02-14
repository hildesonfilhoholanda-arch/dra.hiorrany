
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Stethoscope, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft,
  AlertCircle,
  Zap,
  Sparkles,
  MessageSquare,
  User as UserIcon
} from 'lucide-react';
import { TREATMENTS, TIME_SLOTS, CLINIC_INFO } from '../constants';
import { User as UserType, TreatmentType, Appointment } from '../types';
import { GoogleGenAI } from '@google/genai';

interface Props {
  user: UserType;
}

const SchedulingPage: React.FC<Props> = ({ user }) => {
  const [step, setStep] = useState(1);
  const [selectedTreatment, setSelectedTreatment] = useState<TreatmentType | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [existingAppointments, setExistingAppointments] = useState<Appointment[]>([]);
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const all = JSON.parse(localStorage.getItem('dental_appointments') || '[]');
    setExistingAppointments(all);
  }, []);

  const isTimeOccupied = (date: string, time: string) => {
    return existingAppointments.some(app => app.date === date && app.time === time && app.status !== 'CANCELLED');
  };

  const handleAiRecommendation = async () => {
    if (!aiPrompt.trim()) return;
    setIsAiLoading(true);
    setError('');
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Você é um assistente da clínica Dental Solutions da Dra Hiorrany Holanda em Iguatu. 
        O paciente diz: "${aiPrompt}". 
        Com base nisso, sugira um dos seguintes tratamentos da nossa lista: ${TREATMENTS.map(t => t.label).join(', ')}. 
        Retorne APENAS o nome do tratamento sugerido.`,
      });
      
      const suggestedLabel = response.text.trim();
      const found = TREATMENTS.find(t => suggestedLabel.toLowerCase().includes(t.label.toLowerCase()));
      
      if (found) {
        setSelectedTreatment(found.label as TreatmentType);
        setStep(2);
      } else {
        setError('Não consegui identificar o tratamento ideal. Por favor, escolha manualmente abaixo.');
      }
    } catch (e) {
      console.error(e);
      setError('Erro na IA. Por favor, escolha o tratamento manualmente.');
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleConfirm = () => {
    if (!selectedTreatment || !selectedDate || !selectedTime) {
      setError('Por favor, preencha todos os campos.');
      return;
    }

    const newAppointment: Appointment = {
      id: Math.random().toString(36).substr(2, 9),
      patientId: user.id,
      patientName: user.name,
      treatmentType: selectedTreatment,
      date: selectedDate,
      time: selectedTime,
      status: 'PENDING'
    };

    const all = [...existingAppointments, newAppointment];
    localStorage.setItem('dental_appointments', JSON.stringify(all));
    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <div className="max-w-md mx-auto px-6 py-20 text-center animate-fade-in">
        <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
          <CheckCircle2 size={56} className="animate-bounce" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Agendamento Realizado!</h2>
        <p className="text-gray-600 mb-10">Dra. Hiorrany e sua equipe esperam por você.</p>
        
        <div className="bg-white border border-gray-100 rounded-3xl p-8 text-left mb-10 shadow-xl space-y-4">
          <div className="flex justify-between border-b border-gray-50 pb-3"><span className="text-gray-400 font-medium">Serviço</span> <span className="font-bold text-blue-600">{selectedTreatment}</span></div>
          <div className="flex justify-between border-b border-gray-50 pb-3"><span className="text-gray-400 font-medium">Data</span> <span className="font-bold">{new Date(selectedDate).toLocaleDateString('pt-BR')}</span></div>
          <div className="flex justify-between pb-3"><span className="text-gray-400 font-medium">Horário</span> <span className="font-bold">{selectedTime}</span></div>
        </div>

        <button onClick={() => navigate('/history')} className="w-full bg-blue-600 text-white font-bold py-5 rounded-2xl hover:bg-blue-700 transition-all shadow-lg active:scale-95">
          Ver Meus Agendamentos
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-16">
        <div>
          <h1 className="text-4xl font-black text-gray-900 mb-2">Novo Agendamento</h1>
          <p className="text-gray-500 font-medium tracking-wide">Agende sua consulta em tempo real.</p>
        </div>
        {/* Progress Nav */}
        <div className="flex items-center gap-3">
          {[1, 2, 3].map((s) => (
            <div key={s} className={`w-10 h-1 h-2 rounded-full transition-all duration-500 ${step >= s ? 'bg-blue-600' : 'bg-gray-200'}`} />
          ))}
        </div>
      </div>

      {error && (
        <div className="mb-8 p-5 bg-red-50 border border-red-100 text-red-600 rounded-2xl flex items-center gap-3 animate-fade-in">
          <AlertCircle size={24} />
          <p className="font-semibold">{error}</p>
        </div>
      )}

      {/* Step 1: AI Assistant & Treatment Selection */}
      {step === 1 && (
        <div className="space-y-12 animate-fade-in">
          {/* AI Helper */}
          <div className="bg-blue-600 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:scale-110 transition-transform"><Sparkles size={120}/></div>
            <div className="relative z-10">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><Zap size={24} className="text-yellow-400 fill-yellow-400" /> Assistente Virtual</h2>
              <p className="text-blue-100 mb-8 max-w-lg">Descreva seu sintoma ou desejo e nossa IA recomenda o tratamento ideal para você.</p>
              <div className="flex gap-4">
                <input 
                  type="text" 
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="Ex: Estou com muita dor no dente de trás..."
                  className="flex-grow p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl outline-none focus:ring-2 focus:ring-white/50 text-white placeholder:text-white/40"
                />
                <button 
                  onClick={handleAiRecommendation}
                  disabled={isAiLoading || !aiPrompt.trim()}
                  className="bg-white text-blue-600 font-bold px-8 rounded-2xl hover:bg-gray-100 disabled:opacity-50 transition-all flex items-center gap-2"
                >
                  {isAiLoading ? <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent animate-spin rounded-full"></div> : <MessageSquare size={18} />} Sugerir
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TREATMENTS.map(t => (
              <button
                key={t.id}
                onClick={() => { setSelectedTreatment(t.label as TreatmentType); setStep(2); }}
                className={`p-8 rounded-[2rem] border-2 text-left transition-all hover:scale-105 active:scale-95 group relative overflow-hidden ${selectedTreatment === t.label ? 'border-blue-600 bg-blue-50 shadow-xl' : 'border-gray-100 bg-white hover:border-blue-200 shadow-sm'}`}
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors ${selectedTreatment === t.label ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-600'}`}>
                  {t.icon}
                </div>
                <h3 className="font-bold text-xl mb-2 text-gray-900">{t.label}</h3>
                <p className="text-gray-500 text-sm font-medium">{t.desc}</p>
                <ChevronRight size={24} className="absolute bottom-8 right-8 text-gray-200 group-hover:text-blue-600 transition-colors" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Date & Time Picker */}
      {step === 2 && (
        <div className="space-y-10 animate-fade-in">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">Selecione o melhor horário</h2>
            <button onClick={() => setStep(1)} className="text-blue-600 font-bold flex items-center gap-1 hover:underline"><ChevronLeft size={18}/> Alterar tratamento</button>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-gray-50">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6 block">Calendário</label>
              <input 
                type="date"
                min={new Date().toISOString().split('T')[0]}
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full p-5 bg-gray-50 border-none rounded-2xl outline-none focus:ring-4 focus:ring-blue-100 font-bold text-lg text-gray-700 appearance-none"
              />
              <div className="mt-8 grid grid-cols-2 gap-4">
                 <div className="p-4 bg-blue-50 rounded-2xl text-center"><p className="text-xs font-bold text-blue-400">STATUS</p><p className="font-bold text-blue-700">Agenda Aberta</p></div>
                 <div className="p-4 bg-gray-50 rounded-2xl text-center"><p className="text-xs font-bold text-gray-400">UNIDADE</p><p className="font-bold text-gray-700">Iguatu-CE</p></div>
              </div>
            </div>

            <div className="space-y-6">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-widest block">Horários Disponíveis</label>
              <div className="grid grid-cols-2 gap-3">
                {TIME_SLOTS.map(time => {
                  const occupied = isTimeOccupied(selectedDate, time);
                  return (
                    <button
                      key={time}
                      disabled={!selectedDate || occupied}
                      onClick={() => setSelectedTime(time)}
                      className={`p-5 rounded-2xl text-sm font-bold transition-all ${
                        occupied 
                          ? 'bg-gray-100 text-gray-300 line-through'
                          : selectedTime === time 
                            ? 'bg-blue-600 text-white shadow-xl scale-105' 
                            : 'bg-white border border-gray-100 text-gray-700 hover:border-blue-600 hover:shadow-md'
                      }`}
                    >
                      {time}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <button 
            disabled={!selectedDate || !selectedTime}
            onClick={() => setStep(3)}
            className="w-full bg-blue-600 text-white font-black py-6 rounded-[2rem] shadow-2xl hover:bg-blue-700 active:scale-95 transition-all disabled:opacity-50 disabled:shadow-none flex items-center justify-center gap-4 text-xl"
          >
            Avançar para Confirmação <ChevronRight size={24} />
          </button>
        </div>
      )}

      {/* Step 3: Final Review */}
      {step === 3 && (
        <div className="max-w-2xl mx-auto space-y-10 animate-fade-in">
          <h2 className="text-3xl font-bold text-center">Quase lá! Confira os detalhes.</h2>
          <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-gray-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16"></div>
            <div className="space-y-8 relative z-10">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-3xl flex items-center justify-center"><Stethoscope size={32}/></div>
                <div><p className="text-sm text-gray-400 font-bold uppercase tracking-widest">Tratamento</p><p className="text-2xl font-black text-gray-900">{selectedTreatment}</p></div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-3xl flex items-center justify-center"><CalendarIcon size={32}/></div>
                <div><p className="text-sm text-gray-400 font-bold uppercase tracking-widest">Agendamento</p><p className="text-2xl font-black text-gray-900">{new Date(selectedDate).toLocaleDateString('pt-BR')} às {selectedTime}</p></div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-3xl flex items-center justify-center"><UserIcon size={32}/></div>
                <div><p className="text-sm text-gray-400 font-bold uppercase tracking-widest">Especialista</p><p className="text-2xl font-black text-gray-900">{CLINIC_INFO.doctor}</p></div>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <button onClick={handleConfirm} className="w-full bg-blue-600 text-white font-black py-6 rounded-[2rem] shadow-2xl hover:bg-blue-700 transition-all text-xl">Finalizar Agendamento</button>
            <button onClick={() => setStep(2)} className="w-full py-4 text-gray-400 font-bold hover:text-gray-600 transition-colors">Voltar e Corrigir</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SchedulingPage;
