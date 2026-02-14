
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Stethoscope, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft,
  AlertCircle
} from 'lucide-react';
import { TREATMENTS, TIME_SLOTS, CLINIC_INFO } from '../constants';
import { User, TreatmentType, Appointment } from '../types';

interface Props {
  user: User;
}

const SchedulingPage: React.FC<Props> = ({ user }) => {
  const [step, setStep] = useState(1);
  const [selectedTreatment, setSelectedTreatment] = useState<TreatmentType | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [existingAppointments, setExistingAppointments] = useState<Appointment[]>([]);
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const all = JSON.parse(localStorage.getItem('dental_appointments') || '[]');
    setExistingAppointments(all);
  }, []);

  const isTimeOccupied = (date: string, time: string) => {
    return existingAppointments.some(app => app.date === date && app.time === time && app.status !== 'CANCELLED');
  };

  const handleConfirm = () => {
    if (!selectedTreatment || !selectedDate || !selectedTime) {
      setError('Por favor, preencha todos os campos.');
      return;
    }

    if (isTimeOccupied(selectedDate, selectedTime)) {
      setError('Este horário acabou de ser ocupado. Por favor, escolha outro.');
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
    
    // Simulate Notification
    console.log("Email de confirmação enviado para " + user.email);
    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <div className="max-w-md mx-auto px-6 py-20 text-center">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={48} />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Agendamento Realizado!</h2>
        <p className="text-gray-600 mb-8">Um e-mail de confirmação foi enviado para você.</p>
        
        <div className="bg-white border border-gray-200 rounded-2xl p-6 text-left mb-8 space-y-3">
          <div className="flex justify-between border-b pb-2"><span className="text-gray-500">Paciente:</span> <span className="font-semibold">{user.name}</span></div>
          <div className="flex justify-between border-b pb-2"><span className="text-gray-500">Serviço:</span> <span className="font-semibold">{selectedTreatment}</span></div>
          <div className="flex justify-between border-b pb-2"><span className="text-gray-500">Data:</span> <span className="font-semibold">{new Date(selectedDate).toLocaleDateString('pt-BR')}</span></div>
          <div className="flex justify-between border-b pb-2"><span className="text-gray-500">Horário:</span> <span className="font-semibold">{selectedTime}</span></div>
          <div className="text-sm text-center text-blue-600 pt-2 font-medium">{CLINIC_INFO.address}</div>
        </div>

        <button 
          onClick={() => navigate('/history')}
          className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-colors"
        >
          Ver Meus Agendamentos
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Agendar Consulta</h1>
      <p className="text-gray-500 mb-10">Siga os passos abaixo para marcar seu horário.</p>

      {/* Progress Bar */}
      <div className="flex items-center gap-4 mb-12">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${step >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>1</div>
        <div className="flex-grow h-1 bg-gray-200 rounded"><div className={`h-full bg-blue-600 rounded transition-all ${step === 2 ? 'w-1/2' : step === 3 ? 'w-full' : 'w-0'}`}></div></div>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${step >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>2</div>
        <div className="flex-grow h-1 bg-gray-200 rounded"><div className={`h-full bg-blue-600 rounded transition-all ${step === 3 ? 'w-full' : 'w-0'}`}></div></div>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${step >= 3 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>3</div>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl flex items-center gap-2">
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      {/* Step 1: Treatment */}
      {step === 1 && (
        <div className="space-y-6">
          <h2 className="text-xl font-bold flex items-center gap-2"><Stethoscope className="text-blue-600" /> Qual procedimento você deseja?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TREATMENTS.map(t => (
              <button
                key={t.id}
                onClick={() => { setSelectedTreatment(t.label as TreatmentType); setStep(2); }}
                className={`p-6 rounded-2xl border-2 text-left transition-all flex items-center justify-between group ${selectedTreatment === t.label ? 'border-blue-600 bg-blue-50' : 'border-gray-100 bg-white hover:border-blue-200'}`}
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gray-50 rounded-xl group-hover:bg-blue-100 transition-colors">{t.icon}</div>
                  <span className="font-semibold text-gray-800">{t.label}</span>
                </div>
                <ChevronRight size={18} className="text-gray-300 group-hover:text-blue-600" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Date & Time */}
      {step === 2 && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2"><CalendarIcon className="text-blue-600" /> Escolha o Dia e Horário</h2>
            <button onClick={() => setStep(1)} className="text-sm font-semibold text-blue-600 flex items-center gap-1"><ChevronLeft size={16} /> Voltar</button>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <label className="text-sm font-semibold text-gray-700 block">Data da Consulta</label>
              <input 
                type="date"
                min={new Date().toISOString().split('T')[0]}
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full p-4 bg-white border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-600"
              />
              <p className="text-xs text-gray-400">Funcionamos de Segunda a Sábado.</p>
            </div>

            <div className="space-y-4">
              <label className="text-sm font-semibold text-gray-700 block">Horário Disponível</label>
              <div className="grid grid-cols-3 gap-2">
                {TIME_SLOTS.map(time => {
                  const occupied = isTimeOccupied(selectedDate, time);
                  return (
                    <button
                      key={time}
                      disabled={!selectedDate || occupied}
                      onClick={() => setSelectedTime(time)}
                      className={`py-3 px-2 rounded-xl text-sm font-semibold transition-all ${
                        occupied 
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          : selectedTime === time 
                            ? 'bg-blue-600 text-white shadow-lg' 
                            : 'bg-white border border-gray-200 text-gray-700 hover:border-blue-600'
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
            className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl shadow-lg disabled:opacity-50 disabled:shadow-none transition-all flex items-center justify-center gap-2"
          >
            Continuar para Resumo <ChevronRight size={18} />
          </button>
        </div>
      )}

      {/* Step 3: Confirmation */}
      {step === 3 && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2"><CheckCircle2 className="text-blue-600" /> Resumo do Agendamento</h2>
            <button onClick={() => setStep(2)} className="text-sm font-semibold text-blue-600 flex items-center gap-1"><ChevronLeft size={16} /> Voltar</button>
          </div>

          <div className="bg-white border-2 border-blue-50 rounded-3xl p-8 shadow-sm">
            <div className="grid gap-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 shrink-0"><Stethoscope size={20} /></div>
                <div>
                  <p className="text-sm text-gray-400 font-medium">Procedimento</p>
                  <p className="text-lg font-bold text-gray-900">{selectedTreatment}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 shrink-0"><CalendarIcon size={20} /></div>
                <div>
                  <p className="text-sm text-gray-400 font-medium">Data e Hora</p>
                  <p className="text-lg font-bold text-gray-900">
                    {new Date(selectedDate).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })} às {selectedTime}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 shrink-0"><CheckCircle2 size={20} /></div>
                <div>
                  <p className="text-sm text-gray-400 font-medium">Local</p>
                  <p className="text-lg font-bold text-gray-900">Dental Solutions</p>
                  <p className="text-sm text-gray-500">{CLINIC_INFO.address}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <button 
              onClick={handleConfirm}
              className="w-full bg-blue-600 text-white font-bold py-5 rounded-3xl shadow-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
            >
              Confirmar Agendamento
            </button>
            <p className="text-center text-xs text-gray-400">Ao confirmar, você concorda com nossos termos de cancelamento e processamento de dados (LGPD).</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SchedulingPage;
