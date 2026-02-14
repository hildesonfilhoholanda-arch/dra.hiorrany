
import React, { useState, useEffect } from 'react';
import { Calendar, Clock, ClipboardList, Info, AlertCircle } from 'lucide-react';
import { Appointment, User } from '../types';

interface Props {
  user: User;
}

const PatientHistory: React.FC<Props> = ({ user }) => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    const all = JSON.parse(localStorage.getItem('dental_appointments') || '[]');
    setAppointments(all.filter((a: Appointment) => a.patientId === user.id));
  }, [user.id]);

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Minhas Consultas</h1>
        <p className="text-gray-500">Acompanhe seu histórico de atendimentos e próximos agendamentos.</p>
      </div>

      <div className="space-y-6">
        {appointments.length === 0 ? (
          <div className="bg-white p-12 rounded-3xl border-2 border-dashed border-gray-200 text-center">
             <Calendar className="mx-auto text-gray-300 mb-4" size={48} />
             <h3 className="text-xl font-bold text-gray-600 mb-2">Você ainda não agendou nada.</h3>
             <p className="text-gray-400 max-w-xs mx-auto mb-6">Comece agora mesmo a cuidar do seu sorriso!</p>
             <button className="bg-blue-600 text-white font-bold py-3 px-8 rounded-xl">Agendar Primeiro Horário</button>
          </div>
        ) : (
          appointments.map(app => (
            <div key={app.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col md:flex-row">
              <div className={`p-6 md:w-48 text-center flex flex-col justify-center gap-1 ${
                app.status === 'ATTENDED' ? 'bg-green-50 text-green-700' :
                app.status === 'CANCELLED' ? 'bg-red-50 text-red-700' :
                'bg-blue-50 text-blue-700'
              }`}>
                <span className="text-sm font-bold uppercase tracking-widest">{new Date(app.date).toLocaleDateString('pt-BR', { month: 'short' })}</span>
                <span className="text-3xl font-black">{new Date(app.date).getDate()}</span>
                <span className="text-sm font-bold">{app.time}</span>
              </div>
              
              <div className="p-6 flex-grow">
                 <div className="flex justify-between items-start mb-4">
                    <div>
                       <h3 className="text-xl font-bold text-gray-900">{app.treatmentType}</h3>
                       <p className="text-gray-400 text-sm">Protocolo: #{app.id}</p>
                    </div>
                    <span className={`px-4 py-1 rounded-full text-[10px] font-bold uppercase ${
                      app.status === 'ATTENDED' ? 'bg-green-100 text-green-700' :
                      app.status === 'PENDING' ? 'bg-blue-100 text-blue-700' :
                      app.status === 'CONFIRMED' ? 'bg-blue-600 text-white' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {app.status === 'PENDING' ? 'Aguardando Confirmação' : 
                       app.status === 'CONFIRMED' ? 'Confirmado' : 
                       app.status === 'ATTENDED' ? 'Atendimento Concluído' : 'Cancelado'}
                    </span>
                 </div>

                 {app.status === 'ATTENDED' && (
                    <div className="bg-gray-50 rounded-2xl p-4 space-y-3">
                       <div className="flex items-start gap-2">
                          <ClipboardList size={16} className="text-blue-600 shrink-0 mt-1" />
                          <div>
                             <p className="text-xs font-bold text-gray-400 uppercase">Observações Clínicas</p>
                             <p className="text-sm text-gray-700">{app.clinicalNotes || 'Nenhuma observação registrada.'}</p>
                          </div>
                       </div>
                       {app.nextRecommendation && (
                          <div className="flex items-start gap-2">
                             <Info size={16} className="text-green-600 shrink-0 mt-1" />
                             <div>
                                <p className="text-xs font-bold text-gray-400 uppercase">Próximo Passo</p>
                                <p className="text-sm font-semibold text-gray-900">{app.nextRecommendation}</p>
                             </div>
                          </div>
                       )}
                    </div>
                 )}

                 {app.status === 'PENDING' && (
                    <div className="flex items-center gap-2 text-blue-600 bg-blue-50 p-3 rounded-xl">
                       <AlertCircle size={16} />
                       <p className="text-xs font-medium">Nossa equipe confirmará seu horário em breve via WhatsApp.</p>
                    </div>
                 )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default PatientHistory;
