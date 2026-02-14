
import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  FileText, 
  Plus, 
  Save, 
  History, 
  Search, 
  ClipboardCheck,
  Zap
} from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import { Appointment } from '../types';

const CompletedPatients: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [selectedApp, setSelectedApp] = useState<Appointment | null>(null);
  const [clinicalNotes, setClinicalNotes] = useState('');
  const [results, setResults] = useState('');
  const [recommendation, setRecommendation] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    const all = JSON.parse(localStorage.getItem('dental_appointments') || '[]');
    setAppointments(all.filter((a: Appointment) => a.status === 'CONFIRMED' || a.status === 'ATTENDED'));
  }, []);

  const handleAttend = (id: string) => {
    const app = appointments.find(a => a.id === id);
    if (app) setSelectedApp(app);
  };

  const handleSave = () => {
    if (!selectedApp) return;

    const updated = JSON.parse(localStorage.getItem('dental_appointments') || '[]').map((a: Appointment) => 
      a.id === selectedApp.id 
        ? { ...a, status: 'ATTENDED', clinicalNotes, results, nextRecommendation: recommendation } 
        : a
    );

    localStorage.setItem('dental_appointments', JSON.stringify(updated));
    setAppointments(updated.filter((a: Appointment) => a.status === 'CONFIRMED' || a.status === 'ATTENDED'));
    setSelectedApp(null);
    setClinicalNotes('');
    setResults('');
    setRecommendation('');
  };

  const generateSmartNotes = async () => {
    if (!selectedApp) return;
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Como assistente clínico odontológico para a Dra. Hiorrany Holanda, gere uma nota clínica formal e profissional em Português para o procedimento: ${selectedApp.treatmentType}. 
        Inclua observações padrão de biossegurança, técnica utilizada e cuidados pós-operatórios sugeridos. 
        Mantenha o tom profissional e técnico.`,
        config: { temperature: 0.7 }
      });
      setClinicalNotes(response.text || '');
    } catch (error) {
      console.error(error);
      alert('Erro ao gerar notas inteligentes.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="mb-10">
        <h1 className="text-2xl font-bold text-gray-900">Pacientes Atendidos</h1>
        <p className="text-gray-500">Registre os resultados e histórico clínico dos seus pacientes.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* List */}
        <div className="lg:col-span-1 space-y-4">
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar por nome..."
              className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl outline-none shadow-sm"
            />
          </div>

          <div className="space-y-3 h-[600px] overflow-y-auto pr-2 custom-scrollbar">
            {appointments.map(app => (
              <button
                key={app.id}
                onClick={() => handleAttend(app.id)}
                className={`w-full p-4 rounded-2xl text-left border-2 transition-all group ${
                  selectedApp?.id === app.id ? 'border-blue-600 bg-blue-50 shadow-md' : 'border-white bg-white hover:border-blue-100 shadow-sm'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{app.patientName}</h4>
                  {app.status === 'ATTENDED' ? (
                    <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Concluído</span>
                  ) : (
                    <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Pendente</span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500 mb-1">
                   <ClipboardCheck size={14} className="text-blue-500" /> {app.treatmentType}
                </div>
                <div className="flex items-center gap-2 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                   {new Date(app.date).toLocaleDateString('pt-BR')} • {app.time}
                </div>
              </button>
            ))}
            {appointments.length === 0 && (
              <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-200">
                <History className="mx-auto text-gray-300 mb-2" size={32} />
                <p className="text-gray-400">Nenhuma consulta confirmada.</p>
              </div>
            )}
          </div>
        </div>

        {/* Clinical Form */}
        <div className="lg:col-span-2">
          {selectedApp ? (
            <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden animate-in fade-in duration-300">
              <div className="p-6 bg-blue-600 text-white flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold">{selectedApp.patientName}</h2>
                  <p className="text-blue-100 text-sm">{selectedApp.treatmentType} — {new Date(selectedApp.date).toLocaleDateString('pt-BR')}</p>
                </div>
                <div className="p-3 bg-white/20 rounded-2xl"><FileText size={24} /></div>
              </div>

              <div className="p-8 space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between items-end">
                     <label className="text-sm font-bold text-gray-700">Observações Clínicas</label>
                     <button 
                       onClick={generateSmartNotes}
                       disabled={isGenerating}
                       className="text-xs flex items-center gap-1 text-blue-600 font-bold hover:text-blue-700 disabled:opacity-50"
                     >
                       <Zap size={14} fill="currentColor" /> {isGenerating ? 'Gerando...' : 'Gerar com IA'}
                     </button>
                  </div>
                  <textarea 
                    rows={4}
                    value={clinicalNotes}
                    onChange={(e) => setClinicalNotes(e.target.value)}
                    placeholder="Detalhe o procedimento realizado..."
                    className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-600 transition-all text-sm"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Resultado Alcançado</label>
                    <input 
                      type="text"
                      value={results}
                      onChange={(e) => setResults(e.target.value)}
                      placeholder="Ex: Sucesso na remoção de tártaro"
                      className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Próxima Recomendação</label>
                    <input 
                      type="text"
                      value={recommendation}
                      onChange={(e) => setRecommendation(e.target.value)}
                      placeholder="Ex: Manutenção em 6 meses"
                      className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none text-sm"
                    />
                  </div>
                </div>

                <div className="pt-4 flex gap-4">
                  <button 
                    onClick={handleSave}
                    className="flex-1 bg-blue-600 text-white font-bold py-4 rounded-2xl shadow-lg hover:bg-blue-700 flex items-center justify-center gap-2 transition-all"
                  >
                    <Save size={20} /> Salvar Registro
                  </button>
                  <button 
                    onClick={() => setSelectedApp(null)}
                    className="px-6 border-2 border-gray-100 text-gray-400 font-bold rounded-2xl hover:bg-gray-50 transition-all"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full bg-white rounded-3xl border-2 border-dashed border-gray-100 flex flex-col items-center justify-center p-12 text-center text-gray-400 min-h-[500px]">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4"><CheckCircle2 size={32} /></div>
              <h3 className="text-xl font-bold text-gray-600 mb-2">Selecione um Paciente</h3>
              <p className="max-w-xs">Escolha um paciente da lista ao lado para registrar os detalhes do atendimento.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CompletedPatients;
