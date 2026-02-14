
import React from 'react';
import { User } from '../types';

interface HeaderProps {
  user: User | null;
  onLogout: () => void;
  onNavigate: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout, onNavigate }) => {
  return (
    <header className="sticky top-0 z-50 glass border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => onNavigate('home')}
        >
          <div className="relative">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-blue-500/20 transition-all duration-500 group-hover:rotate-[360deg] group-hover:scale-110 overflow-hidden border border-white/30">
               <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.4),transparent)]"></div>
               SA
            </div>
            <div className="absolute -inset-1 border-2 border-blue-500/30 rounded-[1.25rem] -z-10 group-hover:scale-125 transition-transform duration-500"></div>
          </div>
          <div className="flex flex-col">
            <span className="font-black text-3xl leading-none tracking-tighter text-slate-900 group-hover:text-blue-600 transition-colors">SA SA</span>
            <span className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.4em] ml-0.5">Explore India</span>
          </div>
        </div>

        <nav className="flex items-center gap-3 sm:gap-8">
          <button 
            onClick={() => onNavigate('trips')} 
            className="hidden md:block text-sm font-black text-slate-500 hover:text-blue-600 uppercase tracking-widest transition-colors"
          >
            Explore
          </button>
          
          {user ? (
            <div className="flex items-center gap-4">
              <div className="h-8 w-px bg-slate-200 mx-2 hidden md:block"></div>
              {user.role === 'admin' && (
                <button 
                  onClick={() => onNavigate('admin')} 
                  className="px-4 py-2 bg-purple-50 text-purple-700 font-black text-xs uppercase rounded-xl hover:bg-purple-100 transition-all"
                >
                  Admin
                </button>
              )}
              <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 rounded-2xl border border-blue-100 hover:border-blue-300 transition-all cursor-pointer"
                   onClick={() => onNavigate('dashboard')}>
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm shadow-md">
                  {user.name[0]}
                </div>
                <span className="hidden sm:inline font-bold text-slate-700 text-sm mr-2">{user.name.split(' ')[0]}</span>
              </div>
              <button 
                onClick={onLogout}
                className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                title="Logout"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </button>
            </div>
          ) : (
            <button 
              onClick={() => onNavigate('login')}
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-widest rounded-2xl shadow-2xl shadow-blue-500/30 transition-all hover:-translate-y-0.5 active:scale-95"
            >
              Get Started
            </button>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
