
import React, { useState } from 'react';
import { Trip, Booking, User, TravelMode } from '../types';
import { storageService } from '../services/storageService';
import { STATES, LOCATION_DATA } from '../constants';

interface AdminProps {
  trips: Trip[];
  bookings: Booking[];
  users: User[];
  onRefresh: () => void;
}

const Admin: React.FC<AdminProps> = ({ trips, bookings, users, onRefresh }) => {
  const [tab, setTab] = useState<'trips' | 'bookings' | 'users'>('trips');
  const [editingTrip, setEditingTrip] = useState<Partial<Trip> | null>(null);

  const handleDeleteTrip = (id: string) => {
    if (confirm('Are you sure you want to delete this trip?')) {
      storageService.deleteTrip(id);
      onRefresh();
    }
  };

  const handleSaveTrip = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTrip) return;

    if (editingTrip.id) {
      storageService.updateTrip(editingTrip as Trip);
    } else {
      const newTrip: Trip = {
        ...(editingTrip as any),
        id: Date.now().toString(),
        rating: 5.0,
        featured: false,
        tags: ['New']
      };
      storageService.addTrip(newTrip);
    }
    setEditingTrip(null);
    onRefresh();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Console</h1>
          <p className="text-slate-500 font-medium">Managing SA SA Travel Agency assets.</p>
        </div>
        <div className="flex bg-slate-100 p-1.5 rounded-2xl">
          {(['trips', 'bookings', 'users'] as const).map(t => (
            <button 
              key={t}
              onClick={() => setTab(t)}
              className={`px-8 py-2.5 rounded-xl text-sm font-black capitalize transition-all ${tab === t ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {tab === 'trips' && (
        <div className="bg-white rounded-[2.5rem] border border-slate-200 overflow-hidden shadow-sm">
          <div className="p-8 border-b border-slate-100 flex justify-between items-center">
            <h2 className="font-black text-2xl tracking-tight">Trip Inventory</h2>
            <button 
              onClick={() => setEditingTrip({ from: '', fromState: STATES[0], to: '', toState: STATES[1], mode: TravelMode.FLIGHT, price: 0, description: '', duration: '0h', departure: new Date().toISOString(), image: 'https://picsum.photos/800/600' })}
              className="bg-blue-600 text-white px-6 py-3 rounded-2xl text-sm font-black shadow-lg shadow-blue-100 active:scale-95 transition-all"
            >
              Create New Trip
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50/50 text-slate-400 text-[10px] uppercase font-black tracking-widest">
                <tr>
                  <th className="px-8 py-5">Journey Route</th>
                  <th className="px-8 py-5">Mode</th>
                  <th className="px-8 py-5">Price</th>
                  <th className="px-8 py-5">Status</th>
                  <th className="px-8 py-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {trips.map(trip => (
                  <tr key={trip.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-8 py-6">
                      <div className="font-black text-slate-900">{trip.from} → {trip.to}</div>
                      <div className="text-[10px] text-slate-400 uppercase font-bold mt-1">{trip.fromState} to {trip.toState}</div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider">{trip.mode}</span>
                    </td>
                    <td className="px-8 py-6 font-black text-slate-800">₹{trip.price.toLocaleString()}</td>
                    <td className="px-8 py-6">
                       <div className="flex items-center gap-1.5">
                          <div className="w-2 h-2 rounded-full bg-green-500"></div>
                          <span className="text-xs font-bold text-slate-500">Active</span>
                       </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex justify-end gap-3">
                        <button onClick={() => setEditingTrip(trip)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                          </svg>
                        </button>
                        <button onClick={() => handleDeleteTrip(trip.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all">
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'bookings' && (
        <div className="bg-white rounded-[2.5rem] border border-slate-200 overflow-hidden shadow-sm">
          <div className="p-8 border-b border-slate-100">
            <h2 className="font-black text-2xl tracking-tight">Revenue & Orders</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50/50 text-slate-400 text-[10px] uppercase font-black tracking-widest">
                <tr>
                  <th className="px-8 py-5">Booking ID</th>
                  <th className="px-8 py-5">Passenger</th>
                  <th className="px-8 py-5">Destination</th>
                  <th className="px-8 py-5">Amount</th>
                  <th className="px-8 py-5">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {bookings.map(booking => {
                  const trip = trips.find(t => t.id === booking.tripId);
                  const user = users.find(u => u.id === booking.userId);
                  return (
                    <tr key={booking.id}>
                      <td className="px-8 py-6 font-mono text-xs font-black text-blue-600">{booking.id}</td>
                      <td className="px-8 py-6">
                        <div className="text-sm font-black text-slate-900">{user?.name}</div>
                        <div className="text-[10px] text-slate-400 font-bold uppercase">{user?.email}</div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="text-sm font-bold">{trip?.to}</div>
                      </td>
                      <td className="px-8 py-6 font-black text-slate-800">₹{booking.totalAmount.toLocaleString()}</td>
                      <td className="px-8 py-6 text-xs text-slate-500 font-bold">
                        {new Date(booking.bookingDate).toLocaleDateString()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {editingTrip && (
        <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-[3rem] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center">
              <h2 className="font-black text-2xl tracking-tight">{editingTrip.id ? 'Edit Adventure' : 'New Adventure'}</h2>
              <button onClick={() => setEditingTrip(null)} className="p-3 hover:bg-slate-100 rounded-2xl transition-all">✕</button>
            </div>
            <form onSubmit={handleSaveTrip} className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">From State</label>
                  <select 
                    value={editingTrip.fromState} 
                    onChange={e => setEditingTrip({...editingTrip, fromState: e.target.value, from: ''})} 
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    {STATES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">From City</label>
                  <select 
                    value={editingTrip.from} 
                    onChange={e => setEditingTrip({...editingTrip, from: e.target.value})} 
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="">Select City</option>
                    {editingTrip.fromState && LOCATION_DATA[editingTrip.fromState].map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">To State</label>
                  <select 
                    value={editingTrip.toState} 
                    onChange={e => setEditingTrip({...editingTrip, toState: e.target.value, to: ''})} 
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    {STATES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">To City</label>
                  <select 
                    value={editingTrip.to} 
                    onChange={e => setEditingTrip({...editingTrip, to: e.target.value})} 
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="">Select City</option>
                    {editingTrip.toState && LOCATION_DATA[editingTrip.toState].map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Mode</label>
                  <select value={editingTrip.mode} onChange={e => setEditingTrip({...editingTrip, mode: e.target.value as TravelMode})} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold outline-none focus:ring-2 focus:ring-blue-600">
                    {Object.values(TravelMode).map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Price (₹)</label>
                  <input required type="number" value={editingTrip.price} onChange={e => setEditingTrip({...editingTrip, price: parseInt(e.target.value)})} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold outline-none focus:ring-2 focus:ring-blue-600" />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Short Description</label>
                <textarea required value={editingTrip.description} onChange={e => setEditingTrip({...editingTrip, description: e.target.value})} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold outline-none focus:ring-2 focus:ring-blue-600 h-28" />
              </div>
              <div className="flex gap-4 pt-4">
                 <button type="submit" className="flex-1 bg-blue-600 text-white py-5 rounded-2xl font-black shadow-xl shadow-blue-100 transition-all active:scale-95">Complete Asset</button>
                 <button type="button" onClick={() => setEditingTrip(null)} className="flex-1 bg-slate-100 text-slate-500 py-5 rounded-2xl font-black transition-all">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
