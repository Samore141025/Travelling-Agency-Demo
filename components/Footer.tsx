
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-20">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <div className="flex items-center gap-3 text-white">
             <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-black text-lg shadow-lg shadow-blue-900/20">
               SA
             </div>
             <div className="flex flex-col">
               <span className="font-black text-xl leading-none tracking-tighter">SA SA</span>
               <span className="text-[8px] font-bold text-blue-500 uppercase tracking-[0.2em]">Travel Agency</span>
             </div>
          </div>
          <p className="text-sm leading-relaxed text-slate-500 font-medium">
            Your premium gateway to exploring the hidden gems of India. Fast, secure, and AI-powered. Experience the heart of Bharat.
          </p>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-widest">Popular Circuits</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-blue-400 transition-colors">Goa Beach Escapes</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">Maharashtra Weekend</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">Rajasthan Heritage</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">Himalayan Peaks</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-widest">Support</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-blue-400 transition-colors">24/7 AI Buddy</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">Booking Support</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-widest">Connect</h4>
          <div className="flex gap-4">
            <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center hover:bg-blue-600 transition-all cursor-pointer text-white font-bold text-xs">FB</div>
            <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center hover:bg-blue-400 transition-all cursor-pointer text-white font-bold text-xs">TW</div>
            <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center hover:bg-pink-600 transition-all cursor-pointer text-white font-bold text-xs">IG</div>
          </div>
          <div className="mt-6">
            <p className="text-[10px] font-bold text-slate-600 uppercase mb-2">Subscribe for updates</p>
            <div className="flex bg-slate-900 rounded-lg overflow-hidden border border-slate-800">
              <input type="email" placeholder="Email" className="bg-transparent border-none px-3 py-2 text-xs text-white focus:ring-0 w-full" />
              <button className="bg-blue-600 text-white px-3 text-xs font-bold">Go</button>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-slate-900 text-center">
        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-700">
          &copy; 2024 SA SA Travel Agency India. Designed for the Modern Traveler.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
