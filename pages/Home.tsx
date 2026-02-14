
import React, { useState, useEffect, useRef } from 'react';
import { Trip } from '../types';
import { STATES, LOCATION_DATA } from '../constants';
import TripCard from '../components/TripCard';

interface HomeProps {
  featuredTrips: Trip[];
  onNavigate: (page: string, id?: string) => void;
  onSearch: (params: { from: string, to: string, fromState?: string, toState?: string }) => void;
}

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1600&q=80",
  "https://images.unsplash.com/photo-1548013146-72479768bada?w=1600&q=80",
  "https://images.unsplash.com/photo-1506461883276-594a12b11cf3?w=1600&q=80",
  "https://images.unsplash.com/photo-1526481285228-5adc2f8e8d05?w=1600&q=80",
  "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?w=1600&q=80"
];

const Home: React.FC<HomeProps> = ({ featuredTrips, onNavigate, onSearch }) => {
  const [fromState, setFromState] = useState('');
  const [fromCity, setFromCity] = useState('');
  const [toState, setToState] = useState('');
  const [toCity, setToCity] = useState('');
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleSearch = () => {
    // Propagate full geographic context to the Trips page
    onSearch({ 
      from: fromCity, 
      to: toCity,
      fromState: fromState,
      toState: toState
    });
    onNavigate('trips');
  };

  return (
    <div className="space-y-16 pb-20 overflow-hidden">
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-slate-900">
        {HERO_IMAGES.map((img, idx) => (
          <div 
            key={idx}
            className={`absolute inset-0 transition-opacity duration-[2000ms] ease-in-out ${idx === bgIndex ? 'opacity-40' : 'opacity-0'}`}
          >
            <img src={img} className="w-full h-full object-cover scale-110" alt="India" />
          </div>
        ))}
        
        <div className="relative z-10 text-center text-white px-4 max-w-6xl w-full">
          <div className="inline-block px-6 py-2 bg-blue-600/30 backdrop-blur-xl rounded-full border border-blue-500/50 text-blue-300 font-black text-xs uppercase tracking-[0.4em] mb-8 animate-bounce-slow">
            Unveil the Heart of Bharat
          </div>

          <h1 className="text-6xl md:text-9xl font-black mb-8 tracking-tighter leading-none select-none drop-shadow-2xl">
            SA <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">SA</span> TRAVEL
          </h1>
          
          <p className="text-xl md:text-2xl mb-16 text-slate-200 max-w-3xl mx-auto font-medium leading-relaxed opacity-80 drop-shadow-md">
            Premium journeys across all 28 states and 8 UTs. Seamless, Secure, Soulful.
          </p>

          <div className="bg-white/10 backdrop-blur-3xl p-8 rounded-[3rem] shadow-[0_32px_128px_-16px_rgba(0,0,0,0.5)] border border-white/20 text-white max-w-5xl mx-auto transition-all hover:bg-white/15">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 items-end">
              <div className="text-left group">
                <label className="block text-[10px] font-black text-blue-300 uppercase mb-2 ml-1 tracking-widest group-hover:text-white transition-colors">Origin State</label>
                <select 
                  value={fromState}
                  onChange={(e) => { setFromState(e.target.value); setFromCity(''); }}
                  className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all font-bold text-sm cursor-pointer hover:bg-white/10"
                >
                  <option className="bg-slate-900" value="">Select State</option>
                  {STATES.map(s => <option className="bg-slate-900" key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="text-left group">
                <label className="block text-[10px] font-black text-blue-300 uppercase mb-2 ml-1 tracking-widest group-hover:text-white transition-colors">From City</label>
                <select 
                  disabled={!fromState}
                  value={fromCity}
                  onChange={(e) => setFromCity(e.target.value)}
                  className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all font-bold text-sm disabled:opacity-30 cursor-pointer hover:bg-white/10"
                >
                  <option className="bg-slate-900" value="">Select City</option>
                  {fromState && LOCATION_DATA[fromState].map(c => <option className="bg-slate-900" key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="text-left group">
                <label className="block text-[10px] font-black text-blue-300 uppercase mb-2 ml-1 tracking-widest group-hover:text-white transition-colors">Dest. State</label>
                <select 
                  value={toState}
                  onChange={(e) => { setToState(e.target.value); setToCity(''); }}
                  className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all font-bold text-sm cursor-pointer hover:bg-white/10"
                >
                  <option className="bg-slate-900" value="">Select State</option>
                  {STATES.map(s => <option className="bg-slate-900" key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="text-left group">
                <label className="block text-[10px] font-black text-blue-300 uppercase mb-2 ml-1 tracking-widest group-hover:text-white transition-colors">To City</label>
                <select 
                  disabled={!toState}
                  value={toCity}
                  onChange={(e) => setToCity(e.target.value)}
                  className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all font-bold text-sm disabled:opacity-30 cursor-pointer hover:bg-white/10"
                >
                  <option className="bg-slate-900" value="">Select City</option>
                  {toState && LOCATION_DATA[toState].map(c => <option className="bg-slate-900" key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <button 
                onClick={handleSearch}
                className="w-full h-[60px] bg-blue-600 hover:bg-blue-500 text-white font-black rounded-2xl transition-all shadow-2xl shadow-blue-500/30 hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
              >
                Let's Go
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-4">
          <div className="max-w-xl">
            <h2 className="text-5xl font-black text-slate-900 tracking-tighter mb-4">Trending Collections</h2>
            <div className="w-24 h-2 bg-blue-600 rounded-full mb-6"></div>
            <p className="text-slate-500 font-medium text-lg">Hand-picked premium experiences for the discerning Indian traveler.</p>
          </div>
          <button 
            onClick={() => onNavigate('trips')}
            className="group px-8 py-3 rounded-2xl border-2 border-slate-200 font-black text-sm uppercase tracking-widest hover:border-blue-600 hover:text-blue-600 transition-all flex items-center gap-2 hover:scale-105"
          >
            Discover All
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredTrips.map(trip => (
            <TripCard key={trip.id} trip={trip} onClick={() => onNavigate('trip', trip.id)} />
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-24 border-y border-slate-200 shadow-inner">
        <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
                <h2 className="text-4xl font-black tracking-tight mb-4">Every State, One Platform.</h2>
                <p className="text-slate-500 font-bold uppercase text-xs tracking-[0.3em]">Direct Bookings Across 28 States & 8 UTs</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
                {STATES.map(state => (
                    <button 
                        key={state}
                        onClick={() => { setToState(state); handleSearch(); }}
                        className="px-5 py-2.5 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 hover:shadow-xl hover:scale-110 transition-all active:scale-90"
                    >
                        {state}
                    </button>
                ))}
            </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
