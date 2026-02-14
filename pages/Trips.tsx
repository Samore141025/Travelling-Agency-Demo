
import React, { useState, useMemo, useEffect } from 'react';
import { Trip, TravelMode, TripCategory } from '../types';
import { STATES, LOCATION_DATA } from '../constants';
import TripCard from '../components/TripCard';

interface TripsProps {
  trips: Trip[];
  onNavigate: (page: string, id?: string) => void;
  initialFilters?: { from: string, to: string, fromState?: string, toState?: string };
}

const SEARCH_BGS = [
  "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1506461883276-594a12b11cf3?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1600&q=80"
];

const Trips: React.FC<TripsProps> = ({ trips, onNavigate, initialFilters }) => {
  const [filters, setFilters] = useState({
    fromState: initialFilters?.fromState || '',
    fromCity: initialFilters?.from || '',
    toState: initialFilters?.toState || '',
    toCity: initialFilters?.to || '',
    mode: 'All',
    maxPrice: 20000,
    minRating: 0,
    maxDuration: 24,
    category: 'All'
  });

  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    // If initialFilters change from props, update local state
    if (initialFilters) {
      setFilters(prev => ({
        ...prev,
        fromState: initialFilters.fromState || prev.fromState,
        fromCity: initialFilters.from || prev.fromCity,
        toState: initialFilters.toState || prev.toState,
        toCity: initialFilters.to || prev.toCity
      }));
    }
  }, [initialFilters]);

  useEffect(() => {
    const timer = setInterval(() => {
      setBgIndex(prev => (prev + 1) % SEARCH_BGS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const filteredTrips = useMemo(() => {
    return trips.filter(t => {
      const matchFromState = !filters.fromState || t.fromState === filters.fromState;
      const matchFromCity = !filters.fromCity || t.from.toLowerCase().includes(filters.fromCity.toLowerCase());
      const matchToState = !filters.toState || t.toState === filters.toState;
      const matchToCity = !filters.toCity || t.to.toLowerCase().includes(filters.toCity.toLowerCase());
      const matchMode = filters.mode === 'All' || t.mode === filters.mode;
      const matchPrice = t.price <= filters.maxPrice;
      const matchRating = t.rating >= filters.minRating;
      const matchDuration = t.durationHours <= filters.maxDuration;
      const matchCategory = filters.category === 'All' || t.category === filters.category;
      
      return matchFromState && matchFromCity && matchToState && matchToCity && matchMode && matchPrice && matchRating && matchDuration && matchCategory;
    });
  }, [trips, filters]);

  const categories: TripCategory[] = ['Family', 'Couples', 'Solo', 'Adventure', 'Religious'];

  return (
    <div className="animate-fade-in">
      <section className="relative h-[35vh] flex items-center justify-center overflow-hidden">
        {SEARCH_BGS.map((bg, idx) => (
          <div 
            key={idx}
            className={`absolute inset-0 transition-opacity duration-[2000ms] ease-in-out ${idx === bgIndex ? 'opacity-100' : 'opacity-0'}`}
          >
            <img src={bg} className="w-full h-full object-cover brightness-50 scale-105" alt="Background" />
          </div>
        ))}
        <div className="relative z-10 text-center text-white p-4">
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-4 drop-shadow-lg">Curated Indian Escapes</h1>
          <p className="text-lg font-medium opacity-90 max-w-2xl mx-auto drop-shadow-md">Refine your search to find the perfect journey across Bharat.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col lg:flex-row gap-12">
        <aside className="w-full lg:w-80 space-y-8 animate-slide-in">
          <div className="bg-white p-8 rounded-[2rem] border border-slate-200 sticky top-28 shadow-sm">
            <h2 className="font-black text-2xl mb-8 tracking-tight">Advanced Filters</h2>
            
            <div className="space-y-8">
              {/* Origin Selection */}
              <div className="space-y-3">
                <label className="block text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Origin</label>
                <select 
                  value={filters.fromState}
                  onChange={(e) => setFilters(prev => ({ ...prev, fromState: e.target.value, fromCity: '' }))}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold focus:ring-2 focus:ring-blue-600 transition-all outline-none"
                >
                  <option value="">Any State</option>
                  {STATES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <select 
                  disabled={!filters.fromState}
                  value={filters.fromCity}
                  onChange={(e) => setFilters(prev => ({ ...prev, fromCity: e.target.value }))}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold focus:ring-2 focus:ring-blue-600 transition-all outline-none disabled:opacity-50"
                >
                  <option value="">Any City</option>
                  {filters.fromState && LOCATION_DATA[filters.fromState].map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              {/* Destination Selection */}
              <div className="space-y-3">
                <label className="block text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Destination</label>
                <select 
                  value={filters.toState}
                  onChange={(e) => setFilters(prev => ({ ...prev, toState: e.target.value, toCity: '' }))}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold focus:ring-2 focus:ring-blue-600 transition-all outline-none"
                >
                  <option value="">Any State</option>
                  {STATES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <select 
                  disabled={!filters.toState}
                  value={filters.toCity}
                  onChange={(e) => setFilters(prev => ({ ...prev, toCity: e.target.value }))}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold focus:ring-2 focus:ring-blue-600 transition-all outline-none disabled:opacity-50"
                >
                  <option value="">Any City</option>
                  {filters.toState && LOCATION_DATA[filters.toState].map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              {/* Best For / Category */}
              <div>
                <label className="block text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Best For</label>
                <div className="flex flex-wrap gap-2">
                  <button 
                    onClick={() => setFilters(prev => ({ ...prev, category: 'All' }))}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all border ${filters.category === 'All' ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-100' : 'bg-slate-50 border-slate-200 text-slate-500 hover:border-blue-300'}`}
                  >
                    All
                  </button>
                  {categories.map(cat => (
                    <button 
                      key={cat}
                      onClick={() => setFilters(prev => ({ ...prev, category: cat }))}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all border ${filters.category === cat ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-100' : 'bg-slate-50 border-slate-200 text-slate-500 hover:border-blue-300'}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Min Rating */}
              <div>
                <label className="block text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Min Rating ({filters.minRating}+ ⭐)</label>
                <input 
                  type="range" min="0" max="5" step="0.5"
                  value={filters.minRating}
                  onChange={(e) => setFilters(prev => ({ ...prev, minRating: parseFloat(e.target.value) }))}
                  className="w-full h-1.5 bg-slate-100 rounded-full appearance-none cursor-pointer accent-blue-600"
                />
              </div>

              {/* Max Duration */}
              <div>
                <label className="block text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Max Duration ({filters.maxDuration}h)</label>
                <input 
                  type="range" min="1" max="48" step="1"
                  value={filters.maxDuration}
                  onChange={(e) => setFilters(prev => ({ ...prev, maxDuration: parseInt(e.target.value) }))}
                  className="w-full h-1.5 bg-slate-100 rounded-full appearance-none cursor-pointer accent-blue-600"
                />
              </div>

              {/* Price Range */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Max Price</label>
                  <span className="text-xs font-black text-blue-600">₹{filters.maxPrice.toLocaleString()}</span>
                </div>
                <input 
                  type="range" min="1000" max="30000" step="500"
                  value={filters.maxPrice}
                  onChange={(e) => setFilters(prev => ({ ...prev, maxPrice: parseInt(e.target.value) }))}
                  className="w-full h-1.5 bg-slate-100 rounded-full appearance-none cursor-pointer accent-blue-600"
                />
              </div>

              <button 
                onClick={() => setFilters({ fromState: '', fromCity: '', toState: '', toCity: '', mode: 'All', maxPrice: 20000, minRating: 0, maxDuration: 24, category: 'All' })}
                className="w-full mt-4 py-2 text-[10px] font-black text-slate-400 hover:text-red-500 transition-colors uppercase tracking-[0.3em]"
              >
                Clear All
              </button>
            </div>
          </div>
        </aside>

        <main className="flex-1">
          <div className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-4xl font-black text-slate-900 tracking-tight">
                Results
              </h1>
              <p className="text-slate-500 font-medium">{filteredTrips.length} journeys matching your criteria</p>
            </div>
            <div className="bg-slate-100 p-1 rounded-xl flex gap-1 h-fit">
               <button className="px-5 py-2 bg-white rounded-lg shadow-sm text-xs font-bold text-slate-800 hover:scale-105 transition-transform">Most Popular</button>
               <button className="px-5 py-2 text-xs font-bold text-slate-400 hover:text-slate-600">Cheapest</button>
            </div>
          </div>

          {filteredTrips.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredTrips.map(trip => (
                <TripCard key={trip.id} trip={trip} onClick={() => onNavigate('trip', trip.id)} />
              ))}
            </div>
          ) : (
            <div className="text-center py-32 bg-slate-50 rounded-[3rem] border-4 border-dashed border-slate-200">
              <div className="text-5xl mb-6">🏜️</div>
              <h3 className="text-2xl font-black text-slate-800 mb-2">No Journeys Found</h3>
              <p className="text-slate-400 font-medium max-w-sm mx-auto">Try adjusting your filters or search criteria for more options.</p>
              <button 
                 onClick={() => setFilters({ fromState: '', fromCity: '', toState: '', toCity: '', mode: 'All', maxPrice: 30000, minRating: 0, maxDuration: 48, category: 'All' })}
                 className="mt-10 px-10 py-4 bg-blue-600 text-white rounded-[1.5rem] font-black shadow-xl hover:scale-105 transition-all"
              >
                Reset Search
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Trips;
