
import React from 'react';
import { Trip } from '../types';

interface TripCardProps {
  trip: Trip;
  onClick: () => void;
}

const TripCard: React.FC<TripCardProps> = ({ trip, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="group bg-white rounded-3xl border border-slate-200 overflow-hidden cursor-pointer hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] hover:-translate-y-2 transition-all duration-500"
    >
      <div className="h-56 overflow-hidden relative">
        <img 
          src={trip.image} 
          alt={trip.to} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-[0.9] group-hover:brightness-100"
        />
        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl text-xs font-black text-slate-900 flex items-center gap-1.5 shadow-xl">
          <span className="text-amber-500">★</span> {trip.rating}
        </div>
        <div className="absolute bottom-4 left-4 flex gap-2">
           <div className="bg-blue-600 text-white px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider shadow-lg">
             {trip.mode}
           </div>
           <div className="bg-white/90 backdrop-blur-sm text-slate-700 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider border border-white/50">
             {trip.category}
           </div>
        </div>
      </div>
      
      <div className="p-6">
        <div className="mb-3">
          <h3 className="font-black text-xl text-slate-900 group-hover:text-blue-600 transition-colors tracking-tight">
            {trip.from} to {trip.to}
          </h3>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{trip.toState}</p>
        </div>
        
        <p className="text-sm text-slate-500 line-clamp-2 mb-6 font-medium leading-relaxed">
          {trip.description}
        </p>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50">
          <div>
            <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest block mb-0.5">Price / Person</span>
            <span className="text-2xl font-black text-blue-600">₹{trip.price.toLocaleString()}</span>
          </div>
          <div className="text-[10px] font-black text-slate-500 bg-slate-100 px-3 py-1.5 rounded-xl uppercase tracking-widest border border-slate-200">
            {trip.duration}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TripCard;
