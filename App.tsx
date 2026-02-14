
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  Calendar, 
  User, 
  Settings, 
  LayoutDashboard, 
  Menu, 
  X, 
  LogOut, 
  ClipboardList,
  Info,
  PhoneCall,
  // Fix: Added missing icons used in footer
  Instagram,
  Mail
} from 'lucide-react';

import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import SchedulingPage from './pages/SchedulingPage';
import AdminDashboard from './pages/AdminDashboard';
import PatientHistory from './pages/PatientHistory';
import CompletedPatients from './pages/CompletedPatients';
import AboutPage from './pages/AboutPage';
import { User as UserType, UserRole } from './types';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<UserType | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('dental_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('dental_user');
    setCurrentUser(null);
    setIsMenuOpen(false);
  };

  return (
    <HashRouter>
      <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
        {/* Navigation */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">DS</div>
              <span className="font-bold text-gray-900 tracking-tight">Dental Solutions</span>
            </Link>

            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-gray-600 hover:bg-gray-100 rounded-full md:hidden"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <nav className="hidden md:flex items-center gap-6">
              <Link to="/" className="text-sm font-medium text-gray-600 hover:text-blue-600">Home</Link>
              <Link to="/about" className="text-sm font-medium text-gray-600 hover:text-blue-600">Sobre</Link>
              <Link to="/scheduling" className="text-sm font-medium text-gray-600 hover:text-blue-600">Agendar</Link>
              {currentUser?.role === UserRole.ADMIN ? (
                <Link to="/admin" className="text-sm font-medium text-blue-600 flex items-center gap-1">
                  <LayoutDashboard size={16} /> Admin
                </Link>
              ) : null}
              {currentUser ? (
                <div className="flex items-center gap-4">
                  <Link to="/history" className="text-sm font-medium text-gray-600 hover:text-blue-600 flex items-center gap-1">
                    <ClipboardList size={16} /> Minhas Consultas
                  </Link>
                  <button onClick={handleLogout} className="text-sm font-medium text-red-600">Sair</button>
                </div>
              ) : (
                <Link to="/login" className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors">Entrar</Link>
              )}
            </nav>
          </div>
        </header>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div className="fixed inset-0 bg-white z-40 flex flex-col pt-20 px-6 gap-6 md:hidden">
            <Link onClick={() => setIsMenuOpen(false)} to="/" className="text-xl font-semibold flex items-center gap-3"><Home /> Home</Link>
            <Link onClick={() => setIsMenuOpen(false)} to="/about" className="text-xl font-semibold flex items-center gap-3"><Info /> Sobre a Clínica</Link>
            <Link onClick={() => setIsMenuOpen(false)} to="/scheduling" className="text-xl font-semibold flex items-center gap-3"><Calendar /> Agendar Consulta</Link>
            {currentUser ? (
              <>
                <Link onClick={() => setIsMenuOpen(false)} to="/history" className="text-xl font-semibold flex items-center gap-3"><ClipboardList /> Minhas Consultas</Link>
                {currentUser.role === UserRole.ADMIN && (
                  <>
                    <Link onClick={() => setIsMenuOpen(false)} to="/admin" className="text-xl font-semibold flex items-center gap-3 text-blue-600"><LayoutDashboard /> Painel Admin</Link>
                    <Link onClick={() => setIsMenuOpen(false)} to="/attended" className="text-xl font-semibold flex items-center gap-3 text-blue-600"><Settings /> Pacientes Atendidos</Link>
                  </>
                )}
                <button onClick={handleLogout} className="text-xl font-semibold flex items-center gap-3 text-red-600 mt-auto mb-10"><LogOut /> Sair</button>
              </>
            ) : (
              <Link onClick={() => setIsMenuOpen(false)} to="/login" className="text-xl font-semibold flex items-center gap-3"><User /> Login / Cadastro</Link>
            )}
          </div>
        )}

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage currentUser={currentUser} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/login" element={<LoginPage onLogin={setCurrentUser} />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/scheduling" element={currentUser ? <SchedulingPage user={currentUser} /> : <Navigate to="/login" />} />
            <Route path="/history" element={currentUser ? <PatientHistory user={currentUser} /> : <Navigate to="/login" />} />
            <Route path="/admin" element={currentUser?.role === UserRole.ADMIN ? <AdminDashboard /> : <Navigate to="/" />} />
            <Route path="/attended" element={currentUser?.role === UserRole.ADMIN ? <CompletedPatients /> : <Navigate to="/" />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>

        <footer className="bg-white border-t border-gray-200 py-10">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <div className="flex justify-center items-center gap-2 mb-4">
              <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold">DS</div>
              <span className="font-bold text-gray-900">Dental Solutions</span>
            </div>
            <p className="text-sm text-gray-500 mb-2">Dra. Hiorrany Holanda - CRO 12344</p>
            <p className="text-xs text-gray-400">Rua Floriano Peixoto, 352 – Iguatu – CE</p>
            <div className="mt-6 flex justify-center gap-6">
              <a href="https://instagram.com/dra.hiorrany_holanda" target="_blank" className="text-gray-400 hover:text-pink-500 transition-colors"><Instagram size={20} /></a>
              <a href="mailto:hiorranyholanda@hotmail.com" className="text-gray-400 hover:text-blue-500 transition-colors"><Mail size={20} /></a>
              <a href="https://wa.me/5588998392563" target="_blank" className="text-gray-400 hover:text-green-500 transition-colors"><PhoneCall size={20} /></a>
            </div>
          </div>
        </footer>
      </div>
    </HashRouter>
  );
};

export default App;
