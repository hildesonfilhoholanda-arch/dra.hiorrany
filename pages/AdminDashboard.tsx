
import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Calendar, 
  TrendingUp, 
  Search, 
  Filter, 
  MoreHorizontal, 
  CheckCircle, 
  XCircle,
  Clock,
  Download,
  // Fix: Added missing ChevronRight icon
  ChevronRight
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { Appointment, TreatmentType } from '../types';

const AdminDashboard: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [filter, setFilter] = useState<string>('Tudo');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const all = JSON.parse(localStorage.getItem('dental_appointments') || '[]');
    setAppointments(all);
  }, []);

  const stats = {
    today: appointments.filter(a => a.date === new Date().toISOString().split('T')[0]).length,
    totalPatients: new Set(appointments.map(a => a.patientId)).size,
    byType: appointments.reduce((acc, curr) => {
      acc[curr.treatmentType] = (acc[curr.treatmentType] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  };

  const chartData = Object.keys(stats.byType).map(type => ({
    name: type,
    value: stats.byType[type]
  }));

  const COLORS = ['#2563eb', '#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe'];

  const filteredAppointments = appointments.filter(a => {
    const matchesFilter = filter === 'Tudo' || a.status === filter;
    const matchesSearch = a.patientName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleStatusChange = (id: string, newStatus: Appointment['status']) => {
    const updated = appointments.map(a => a.id === id ? { ...a, status: newStatus } : a);
    setAppointments(updated);
    localStorage.setItem('dental_appointments', JSON.stringify(updated));
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Painel Administrativo</h1>
          <p className="text-gray-500">Gestão de agenda e estatísticas da clínica.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50">
          <Download size={16} /> Exportar Relatório Mensal
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-4"><Calendar size={24} /></div>
          <p className="text-sm text-gray-500 font-medium">Agendamentos Hoje</p>
          <p className="text-3xl font-bold text-gray-900">{stats.today}</p>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-4"><Users size={24} /></div>
          <p className="text-sm text-gray-500 font-medium">Total de Pacientes</p>
          <p className="text-3xl font-bold text-gray-900">{stats.totalPatients}</p>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-4"><TrendingUp size={24} /></div>
          <p className="text-sm text-gray-500 font-medium">Crescimento Semanal</p>
          <p className="text-3xl font-bold text-gray-900">+12%</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Appointments List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-50 flex flex-col sm:flex-row justify-between gap-4">
              <h3 className="font-bold text-lg">Próximas Consultas</h3>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  <input 
                    type="text" 
                    placeholder="Buscar paciente..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 bg-gray-50 border-none rounded-lg text-sm outline-none w-full sm:w-auto"
                  />
                </div>
                <select 
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="bg-gray-50 border-none rounded-lg text-sm p-2 outline-none"
                >
                  <option value="Tudo">Todos</option>
                  <option value="PENDING">Pendentes</option>
                  <option value="CONFIRMED">Confirmados</option>
                  <option value="ATTENDED">Atendidos</option>
                </select>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50 text-xs font-bold text-gray-400 uppercase tracking-wider">
                    <th className="px-6 py-4">Paciente</th>
                    <th className="px-6 py-4">Procedimento</th>
                    <th className="px-6 py-4">Data/Hora</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredAppointments.length === 0 ? (
                    <tr><td colSpan={5} className="px-6 py-10 text-center text-gray-400">Nenhum agendamento encontrado.</td></tr>
                  ) : (
                    filteredAppointments.map(app => (
                      <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="font-bold text-gray-900">{app.patientName}</div>
                          <div className="text-xs text-gray-500">ID: {app.id}</div>
                        </td>
                        <td className="px-6 py-4 text-sm font-medium text-gray-600">{app.treatmentType}</td>
                        <td className="px-6 py-4 text-sm">
                          <div>{new Date(app.date).toLocaleDateString('pt-BR')}</div>
                          <div className="text-xs text-blue-600 font-bold">{app.time}</div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                            app.status === 'CONFIRMED' ? 'bg-green-100 text-green-700' :
                            app.status === 'PENDING' ? 'bg-yellow-100 text-yellow-700' :
                            app.status === 'ATTENDED' ? 'bg-blue-100 text-blue-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {app.status === 'PENDING' ? 'Pendente' : app.status === 'CONFIRMED' ? 'Confirmado' : app.status === 'ATTENDED' ? 'Atendido' : 'Cancelado'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            {app.status === 'PENDING' && (
                              <button onClick={() => handleStatusChange(app.id, 'CONFIRMED')} className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg" title="Confirmar"><CheckCircle size={18} /></button>
                            )}
                            {app.status !== 'ATTENDED' && (
                              <button onClick={() => handleStatusChange(app.id, 'CANCELLED')} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg" title="Cancelar"><XCircle size={18} /></button>
                            )}
                            <button className="p-1.5 text-gray-400 hover:bg-gray-100 rounded-lg"><MoreHorizontal size={18} /></button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Analytics Summary */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="font-bold text-lg mb-6 flex items-center gap-2"><TrendingUp size={20} className="text-blue-600" /> Atendimentos por Tipo</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-blue-600 p-6 rounded-3xl text-white shadow-lg shadow-blue-200">
             <div className="flex items-center gap-2 mb-4"><Clock size={20} /> <span className="font-bold">Lembrete do Dia</span></div>
             <p className="text-sm text-blue-100 mb-6 italic">"A melhor propaganda é um paciente satisfeito com seu novo sorriso."</p>
             <div className="bg-blue-500 rounded-xl p-4 flex justify-between items-center">
                <div>
                   <p className="text-[10px] uppercase font-bold text-blue-200">Próxima Urgência</p>
                   <p className="font-bold">14:00 - João Silva</p>
                </div>
                <button className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"><ChevronRight size={20} /></button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
