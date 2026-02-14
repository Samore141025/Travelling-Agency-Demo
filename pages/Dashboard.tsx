
import React from 'react';
import { User, Booking, Trip } from '../types';
import { jsPDF } from 'jspdf';

interface DashboardProps {
  user: User;
  bookings: Booking[];
  allTrips: Trip[];
  onNavigate: (page: string, id?: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, bookings, allTrips, onNavigate }) => {
  const getTripDetails = (tripId: string) => allTrips.find(t => t.id === tripId);

  const downloadItinerary = (booking: Booking) => {
    const trip = getTripDetails(booking.tripId);
    if (!trip) return;

    const doc = new jsPDF();
    
    // Header
    doc.setFillColor(29, 78, 216);
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.text('SA-SA TRAVEL AGENCY', 10, 25);
    doc.setFontSize(12);
    doc.text('Official Booking Itinerary', 10, 32);

    // Booking Details
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(14);
    doc.text('Booking Information', 10, 55);
    doc.setFontSize(10);
    doc.text(`Booking ID: ${booking.id}`, 10, 62);
    doc.text(`Transaction ID: ${booking.paymentId}`, 10, 67);
    doc.text(`Booking Date: ${new Date(booking.bookingDate).toLocaleDateString()}`, 10, 72);
    doc.text(`Status: ${booking.status.toUpperCase()}`, 10, 77);

    // Trip Details
    doc.setFontSize(14);
    doc.text('Journey Details', 10, 95);
    doc.setFontSize(10);
    doc.text(`From: ${trip.from}`, 10, 102);
    doc.text(`To: ${trip.to}`, 10, 107);
    doc.text(`Travel Mode: ${trip.mode}`, 10, 112);
    doc.text(`Duration: ${trip.duration}`, 10, 117);
    doc.text(`Passengers: ${booking.passengers} Adult(s)`, 10, 122);

    // Passenger Name (Main User)
    doc.setFontSize(12);
    doc.text('Passenger:', 10, 135);
    doc.text(user.name, 10, 140);

    // Billing
    doc.line(10, 150, 200, 150);
    doc.setFontSize(14);
    doc.text('Total Paid', 10, 160);
    doc.setFontSize(16);
    doc.setTextColor(29, 78, 216);
    doc.text(`INR ${booking.totalAmount.toLocaleString()}`, 10, 170);

    // Footer
    doc.setTextColor(100, 100, 100);
    doc.setFontSize(8);
    doc.text('Thank you for choosing SA-SA Travel. Visit us at www.sasa.travel', 10, 280);

    doc.save(`Itinerary_${booking.id}.pdf`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 text-center">
            <div className="w-24 h-24 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-4">
              {user.name[0]}
            </div>
            <h2 className="font-bold text-xl">{user.name}</h2>
            <p className="text-sm text-slate-500">{user.email}</p>
            <div className="mt-6 pt-6 border-t border-slate-100 flex justify-around">
               <div>
                  <p className="text-xl font-bold text-slate-800">{bookings.length}</p>
                  <p className="text-xs text-slate-400 uppercase font-bold">Trips</p>
               </div>
               <div>
                  <p className="text-xl font-bold text-slate-800">4.9</p>
                  <p className="text-xs text-slate-400 uppercase font-bold">Rating</p>
               </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200">
            <h3 className="font-bold mb-4">Account Menu</h3>
            <div className="space-y-2">
              <button className="w-full text-left p-2.5 rounded-xl bg-blue-50 text-blue-600 font-bold text-sm">My Bookings</button>
              <button className="w-full text-left p-2.5 rounded-xl hover:bg-slate-50 text-slate-600 text-sm">Settings</button>
              <button className="w-full text-left p-2.5 rounded-xl hover:bg-slate-50 text-slate-600 text-sm">Customer Support</button>
            </div>
          </div>
        </div>

        {/* Bookings List */}
        <div className="lg:col-span-3">
          <h2 className="text-3xl font-bold mb-8">My Booking History</h2>

          {bookings.length > 0 ? (
            <div className="space-y-6">
              {bookings.map(booking => {
                const trip = getTripDetails(booking.tripId);
                return (
                  <div key={booking.id} className="bg-white p-6 rounded-3xl border border-slate-200 flex flex-col md:flex-row gap-6 hover:shadow-xl transition-all duration-300">
                    <div className="w-full md:w-32 h-32 rounded-2xl overflow-hidden flex-shrink-0">
                      <img src={trip?.image} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="text-xs font-bold text-blue-600 uppercase tracking-widest">{booking.status}</p>
                          <h3 className="text-xl font-bold">{trip?.from} → {trip?.to}</h3>
                        </div>
                        <p className="text-xl font-black text-slate-800">₹{booking.totalAmount.toLocaleString()}</p>
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm text-slate-500 mb-6">
                        <span className="flex items-center gap-1">📅 {new Date(booking.bookingDate).toLocaleDateString()}</span>
                        <span className="flex items-center gap-1">👤 {booking.passengers} Adults</span>
                        <span className="flex items-center gap-1">🆔 {booking.id}</span>
                      </div>
                      <div className="flex gap-3">
                        <button 
                          onClick={() => onNavigate('trip', trip?.id)}
                          className="px-5 py-2.5 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-slate-800 transition-all"
                        >
                          Details
                        </button>
                        <button 
                          onClick={() => downloadItinerary(booking)}
                          className="px-5 py-2.5 border-2 border-slate-100 hover:border-blue-100 hover:bg-blue-50 text-slate-700 text-xs font-bold rounded-xl transition-all flex items-center gap-2"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                          </svg>
                          Download PDF
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white py-20 rounded-3xl border border-dashed border-slate-300 text-center">
              <div className="text-5xl mb-4">🧳</div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Adventure awaits!</h3>
              <p className="text-slate-500 mb-8 max-w-sm mx-auto">You haven't booked any trips yet. Explore India's best destinations today.</p>
              <button 
                onClick={() => onNavigate('trips')}
                className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-blue-100 active:scale-95 transition-all"
              >
                Start Exploring
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
