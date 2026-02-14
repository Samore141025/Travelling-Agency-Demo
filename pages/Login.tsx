
import React, { useState } from 'react';
import { storageService } from '../services/storageService';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
  onNavigate: (page: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onNavigate }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const validateEmail = (email: string) => {
    return String(email)
      .toLowerCase()
      .match(/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/);
  };

  const attemptLogin = (e?: React.FormEvent, customEmail?: string, customPass?: string) => {
    if (e) e.preventDefault();
    setError('');

    const targetEmail = customEmail || email;
    const targetPass = customPass || password;

    if (!validateEmail(targetEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (targetPass.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (isRegistering && !customEmail) {
      if (!name.trim()) {
        setError('Name is required.');
        return;
      }
      if (storageService.findUser(targetEmail)) {
        setError('An account with this email already exists.');
        return;
      }
      const newUser: User = {
        id: 'u' + Date.now(),
        email: targetEmail,
        password: targetPass,
        name,
        role: 'user',
        createdAt: new Date().toISOString()
      };
      storageService.addUser(newUser);
      storageService.setCurrentUser(newUser);
      onLogin(newUser);
    } else {
      const user = storageService.findUser(targetEmail);
      if (user && user.password === targetPass) {
        storageService.setCurrentUser(user);
        onLogin(user);
      } else {
        setError('Invalid credentials. Please use admin@sasa.travel / admin123 for demo.');
      }
    }
  };

  const handleDemoLogin = (role: 'admin' | 'user') => {
    if (role === 'admin') {
      attemptLogin(undefined, 'admin@sasa.travel', 'admin123');
    } else {
      attemptLogin(undefined, 'test@test.com', '123456');
    }
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center px-4 py-20 bg-slate-50">
      <div className="bg-white w-full max-w-md p-10 rounded-[2.5rem] border border-slate-200 shadow-2xl animate-in fade-in zoom-in duration-500">
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl flex items-center justify-center text-white text-3xl font-black mx-auto mb-6 shadow-xl shadow-blue-200">SA</div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{isRegistering ? 'Join SA SA' : 'Welcome Back'}</h1>
          <p className="text-slate-500 mt-3 font-medium">India's most premium travel network.</p>
        </div>

        <form onSubmit={attemptLogin} className="space-y-5">
          {isRegistering && (
            <div className="space-y-1.5">
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
              <input 
                required
                type="text" 
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Ex. Rahul Sharma"
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 transition-all font-medium" 
              />
            </div>
          )}
          <div className="space-y-1.5">
            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
            <input 
              required
              type="email" 
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="rahul@email.com"
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 transition-all font-medium" 
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Password</label>
            <input 
              required
              type="password" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 transition-all font-medium" 
            />
          </div>

          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-xl flex items-center gap-3">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                 <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
               </svg>
               <p className="text-red-800 text-sm font-bold">{error}</p>
            </div>
          )}

          <button 
            type="submit"
            className="w-full py-5 bg-blue-600 hover:bg-blue-700 text-white font-black text-sm uppercase tracking-widest rounded-2xl shadow-2xl shadow-blue-500/20 transition-all active:scale-[0.98] transform hover:-translate-y-0.5"
          >
            {isRegistering ? 'Create Account' : 'Sign In Now'}
          </button>
        </form>

        <div className="mt-10 pt-8 border-t border-slate-100 text-center">
          <p className="text-slate-500 font-medium">
            {isRegistering ? 'Already a member?' : "Don't have an account?"}
            <button 
              onClick={() => { setIsRegistering(!isRegistering); setError(''); }}
              className="text-blue-600 font-extrabold ml-2 hover:underline"
            >
              {isRegistering ? 'Sign In' : 'Sign Up'}
            </button>
          </p>
        </div>

        <div className="mt-6">
           <div className="relative flex py-5 items-center">
              <div className="flex-grow border-t border-slate-100"></div>
              <span className="flex-shrink mx-4 text-slate-300 text-[10px] font-black uppercase tracking-widest">Demo Instant Access</span>
              <div className="flex-grow border-t border-slate-100"></div>
           </div>
           <div className="flex gap-4">
              <button 
                onClick={() => handleDemoLogin('admin')}
                className="flex-1 py-3 border border-slate-200 rounded-xl text-[10px] font-black text-slate-400 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 transition-all uppercase tracking-widest"
              >
                Admin
              </button>
              <button 
                onClick={() => handleDemoLogin('user')}
                className="flex-1 py-3 border border-slate-200 rounded-xl text-[10px] font-black text-slate-400 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 transition-all uppercase tracking-widest"
              >
                User
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
