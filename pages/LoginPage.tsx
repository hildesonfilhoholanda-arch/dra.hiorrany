
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, LogIn, AlertCircle } from 'lucide-react';
import { User, UserRole } from '../types';

interface Props {
  onLogin: (user: User) => void;
}

const LoginPage: React.FC<Props> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Mock Admin Login
    if (email === 'admin@dental.com' && password === 'admin123') {
      const adminUser: User = {
        id: 'admin-1',
        name: 'Administrador Dental Solutions',
        email: 'admin@dental.com',
        cpf: '000.000.000-00',
        dob: '1980-01-01',
        phone: '88999999999',
        role: UserRole.ADMIN
      };
      localStorage.setItem('dental_user', JSON.stringify(adminUser));
      onLogin(adminUser);
      navigate('/admin');
      return;
    }

    // Check localStorage for mock patients
    const storedUsers = JSON.parse(localStorage.getItem('dental_all_patients') || '[]');
    const user = storedUsers.find((u: User) => u.email === email && u.password === password);

    if (user) {
      localStorage.setItem('dental_user', JSON.stringify(user));
      onLogin(user);
      navigate('/');
    } else {
      setError('E-mail ou senha incorretos. Tente novamente.');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden">
        <div className="p-8 text-center bg-blue-600 text-white">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
            <LogIn size={32} />
          </div>
          <h2 className="text-2xl font-bold">Bem-vindo(a)</h2>
          <p className="text-blue-100 mt-2">Acesse sua conta para agendar ou gerenciar suas consultas.</p>
        </div>

        <form onSubmit={handleLogin} className="p-8 space-y-6">
          {error && (
            <div className="flex items-center gap-2 p-3 text-sm text-red-600 bg-red-50 rounded-lg border border-red-100">
              <AlertCircle size={18} />
              {error}
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 block" htmlFor="email">E-mail</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                id="email"
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seuemail@exemplo.com"
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-sm font-semibold text-gray-700 block" htmlFor="password">Senha</label>
              <button type="button" className="text-xs text-blue-600 font-semibold hover:underline">Esqueceu a senha?</button>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                id="password"
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                required
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
          >
            Entrar
          </button>

          <div className="text-center">
            <p className="text-gray-500 text-sm">
              Não tem uma conta? {' '}
              <Link to="/register" className="text-blue-600 font-bold hover:underline">Cadastre-se</Link>
            </p>
          </div>

          <div className="pt-4 border-t border-gray-100">
             <p className="text-[10px] text-gray-400 text-center uppercase tracking-widest">Acesso de Demonstração</p>
             <p className="text-[10px] text-gray-400 text-center">Admin: admin@dental.com / admin123</p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
