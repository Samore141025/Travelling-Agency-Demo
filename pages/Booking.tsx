
import React, { useState } from 'react';
import { Trip, User, Booking as BookingType } from '../types';
import { storageService } from '../services/storageService';

interface BookingProps {
  trip: Trip;
  user: User;
  onSuccess: (bookingId: string) => void;
  onCancel: () => void;
}

const Booking: React.FC<BookingProps> = ({ trip, user, onSuccess, onCancel }) => {
  const [step, setStep] = useState(1);
  const [passengers, setPassengers] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [passengerData, setPassengerData] = useState({
    name: user.name,
    age: '',
    gender: 'Male',
    phone: ''
  });

  const basePrice = trip.price * passengers;
  const gst = Math.round(basePrice * 0.18);
  const convenienceFee = 250;
  const totalAmount = basePrice + gst + convenienceFee;

  const handlePayment = () => {
    // Basic validation check
    if (!passengerData.phone || !passengerData.age) {
      alert("Please fill in all passenger details.");
      return;
    }

    setIsProcessing(true);
    // Simulate payment delay with real-world logic (verification, bank auth)
    setTimeout(() => {
      const newBooking: BookingType = {
        id: 'BK' + Math.floor(Math.random() * 900000 + 100000),
        userId: user.id,
        tripId: trip.id,
        passengers,
        totalAmount,
        bookingDate: new Date().toISOString(),
        status: 'confirmed',
        paymentId: 'TXN' + Date.now().toString().slice(-8)
      };
      storageService.addBooking(newBooking);
      setIsProcessing(false);
      onSuccess(newBooking.id);
    }, 2500);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="mb-10 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={onCancel} className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <h1 className="text-2xl font-bold">Secure Booking</h1>
        </div>
        <div className="flex items-center gap-2">
          {[1, 2, 3].map(s => (
            <div key={s} className={`h-1.5 w-8 rounded-full ${step >= s ? 'bg-blue-600' : 'bg-slate-200'}`}></div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        {step === 1 && (
          <div className="p-8 space-y-8 animate-in fade-in duration-500">
            <div>
              <h2 className="text-xl font-bold mb-4">Journey Details</h2>
              <div className="bg-slate-50 p-4 rounded-xl flex items-center gap-4">
                <img src={trip.image} className="w-16 h-16 rounded-lg object-cover" />
                <div>
                  <p className="font-bold text-slate-800">{trip.from} to {trip.to}</p>
                  <p className="text-sm text-slate-500">{trip.mode} • {trip.duration}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-bold text-slate-700">Passenger Information</h3>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Full Name</label>
                  <input 
                    type="text" 
                    value={passengerData.name}
                    onChange={e => setPassengerData({...passengerData, name: e.target.value})}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" 
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Age</label>
                    <input 
                      type="number" 
                      placeholder="e.g. 25"
                      value={passengerData.age}
                      onChange={e => setPassengerData({...passengerData, age: e.target.value})}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Gender</label>
                    <select 
                      value={passengerData.gender}
                      onChange={e => setPassengerData({...passengerData, gender: e.target.value})}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Mobile Number</label>
                  <input 
                    type="tel" 
                    placeholder="+91 XXXX XXXX XX"
                    value={passengerData.phone}
                    onChange={e => setPassengerData({...passengerData, phone: e.target.value})}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" 
                  />
                </div>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl h-fit border border-slate-100">
                <h3 className="font-bold text-slate-700 mb-4">Price Breakdown</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Base Price (x{passengers})</span>
                    <span>₹{basePrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">GST (18%)</span>
                    <span>₹{gst.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Convenience Fee</span>
                    <span>₹{convenienceFee.toLocaleString()}</span>
                  </div>
                  <div className="border-t border-slate-200 pt-2 flex justify-between font-bold text-lg text-blue-600">
                    <span>Grand Total</span>
                    <span>₹{totalAmount.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <label className="block font-bold text-slate-700">Add Passengers</label>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setPassengers(Math.max(1, passengers - 1))}
                  className="w-10 h-10 border border-slate-200 rounded-lg flex items-center justify-center font-bold hover:bg-slate-50"
                >
                  -
                </button>
                <span className="text-xl font-bold">{passengers}</span>
                <button 
                  onClick={() => setPassengers(Math.min(10, passengers + 1))}
                  className="w-10 h-10 border border-slate-200 rounded-lg flex items-center justify-center font-bold hover:bg-slate-50"
                >
                  +
                </button>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 flex justify-end">
              <button 
                onClick={() => setStep(2)}
                className="px-10 py-3.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="p-8 space-y-8 animate-in slide-in-from-right-10 duration-500">
            <h2 className="text-xl font-bold">Secure Payment Gateway</h2>
            
            <div className="grid grid-cols-2 gap-4">
              <button className="p-4 border-2 border-blue-600 bg-blue-50 rounded-2xl text-left">
                <div className="font-bold text-blue-700">Credit / Debit Card</div>
                <div className="text-xs text-blue-500">Visa, Mastercard, RuPay</div>
              </button>
              <button className="p-4 border-2 border-slate-100 rounded-2xl text-left hover:border-blue-200">
                <div className="font-bold">UPI / NetBanking</div>
                <div className="text-xs text-slate-400">BHIM, PhonePe, Paytm</div>
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Card Number</label>
                <input type="text" maxLength={16} placeholder="XXXX XXXX XXXX XXXX" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 font-mono" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Expiry Date</label>
                  <input type="text" maxLength={5} placeholder="MM / YY" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">CVV</label>
                  <input type="password" maxLength={3} placeholder="***" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>
            </div>

            <div className="bg-amber-50 p-4 rounded-xl flex gap-3 text-xs text-amber-700 border border-amber-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              <span>This is a secure simulation. No real money will be charged. All transactions are logged for demo purposes.</span>
            </div>

            <button 
              onClick={handlePayment}
              disabled={isProcessing}
              className={`w-full py-4 text-white font-bold rounded-2xl shadow-xl transition-all flex items-center justify-center gap-3 ${
                isProcessing ? 'bg-slate-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 shadow-blue-200'
              }`}
            >
              {isProcessing ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  Authorizing Transaction...
                </>
              ) : `Complete Payment of ₹${totalAmount.toLocaleString()}`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Booking;
