
import React, { useState, useEffect } from 'react';
import { Trip, Review } from '../types';
import { storageService } from '../services/storageService';
import { UNSPLASH_IDS } from '../constants';

interface TripDetailProps {
  trip: Trip;
  onBook: () => void;
}

const TripDetail: React.FC<TripDetailProps> = ({ trip, onBook }) => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [newComment, setNewComment] = useState('');
  const [newRating, setNewRating] = useState(5);
  const currentUser = storageService.getCurrentUser();

  useEffect(() => {
    setReviews(storageService.getReviews(trip.id));
  }, [trip.id]);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      alert("Please login to submit a review!");
      return;
    }
    if (!newComment.trim()) return;

    const review: Review = {
      id: 'rev-' + Date.now(),
      tripId: trip.id,
      userName: currentUser.name,
      rating: newRating,
      comment: newComment,
      date: new Date().toISOString()
    };

    storageService.addReview(review);
    setReviews(prev => [review, ...prev]);
    setNewComment('');
    setNewRating(5);
  };

  // Generate gallery images based on the trip ID and constants
  const tripIdx = parseInt(trip.id.split('-')[1]) || 0;
  const galleryImages = [
    UNSPLASH_IDS[(tripIdx + 1) % UNSPLASH_IDS.length],
    UNSPLASH_IDS[(tripIdx + 2) % UNSPLASH_IDS.length],
    UNSPLASH_IDS[(tripIdx + 3) % UNSPLASH_IDS.length],
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-24">
        {/* Left: Image Gallery */}
        <div className="space-y-6">
          <div className="h-[500px] md:h-[650px] rounded-[3rem] overflow-hidden shadow-2xl group relative">
            <img 
              src={trip.image} 
              alt={trip.to} 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
            <div className="absolute bottom-8 left-8">
               <span className="bg-white/20 backdrop-blur-md px-6 py-2 rounded-full text-white font-black text-xs uppercase tracking-[0.3em] border border-white/30">
                 {trip.toState}
               </span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-6">
            {galleryImages.map((id, i) => (
              <div key={i} className="h-28 md:h-32 rounded-[2rem] overflow-hidden cursor-pointer hover:scale-105 transition-all border-2 border-transparent hover:border-blue-600 shadow-lg">
                <img src={`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=400&q=80`} className="w-full h-full object-cover" alt="Gallery" />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Info */}
        <div className="flex flex-col py-4">
          <div className="flex items-center gap-4 mb-8">
             <span className="bg-blue-600 text-white px-5 py-2 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-blue-500/20">{trip.mode}</span>
             <div className="flex items-center gap-1.5 text-amber-500 bg-amber-50 px-4 py-2 rounded-2xl border border-amber-100">
               <span className="text-sm">★</span>
               <span className="text-sm font-black">{trip.rating}</span>
             </div>
             <span className="bg-slate-100 text-slate-500 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest">Best for: {trip.category}</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 tracking-tighter leading-[0.9]">
            Explore <br/>
            <span className="text-blue-600">{trip.to}</span>
          </h1>

          <div className="grid grid-cols-2 gap-8 mb-12 p-8 bg-slate-50 rounded-[2.5rem] border border-slate-200">
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Duration</p>
              <p className="text-xl font-black text-slate-800">{trip.duration}</p>
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Next Opening</p>
              <p className="text-xl font-black text-slate-800">{new Date(trip.departure).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</p>
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">From</p>
              <p className="text-xl font-black text-slate-800">{trip.from}</p>
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Class</p>
              <p className="text-xl font-black text-slate-800">Premium</p>
            </div>
          </div>

          <p className="text-slate-600 leading-relaxed text-lg mb-12 font-medium">
            {trip.description} This all-inclusive premium {trip.mode.toLowerCase()} journey covers everything from seamless transport to luxury stays. Experience {trip.to} like a VIP.
          </p>

          <div className="mt-auto flex flex-col sm:flex-row items-center justify-between gap-8 p-10 bg-slate-900 rounded-[3rem] text-white shadow-3xl">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Package</p>
              <p className="text-5xl font-black text-white">₹{trip.price.toLocaleString()}</p>
            </div>
            <button 
              onClick={onBook}
              className="w-full sm:w-auto px-12 py-5 bg-white text-slate-900 text-sm font-black uppercase tracking-[0.2em] rounded-2xl hover:bg-blue-600 hover:text-white transition-all hover:scale-105 active:scale-95 shadow-xl"
            >
              Book Adventure
            </button>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="bg-slate-50 rounded-[4rem] p-12 border border-slate-200 shadow-inner">
        <div className="flex flex-col md:flex-row gap-16">
           <div className="md:w-1/3">
              <h2 className="text-3xl font-black text-slate-900 mb-4">Traveler Feedback</h2>
              <p className="text-slate-500 font-medium mb-8">Verified experiences from the SA SA community.</p>
              
              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
                 <h4 className="text-sm font-black uppercase tracking-widest mb-6">Leave a Review</h4>
                 <form onSubmit={handleSubmitReview} className="space-y-4">
                    <div>
                       <label className="block text-[10px] font-black text-slate-400 uppercase mb-2">Rating</label>
                       <div className="flex gap-2">
                          {[1,2,3,4,5].map(star => (
                             <button 
                                key={star} 
                                type="button" 
                                onClick={() => setNewRating(star)}
                                className={`text-xl transition-all ${newRating >= star ? 'text-amber-500 scale-110' : 'text-slate-200'}`}
                             >
                                ★
                             </button>
                          ))}
                       </div>
                    </div>
                    <div>
                       <label className="block text-[10px] font-black text-slate-400 uppercase mb-2">Comment</label>
                       <textarea 
                          required
                          value={newComment}
                          onChange={e => setNewComment(e.target.value)}
                          placeholder="Tell us about your trip..."
                          className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium outline-none focus:ring-2 focus:ring-blue-600 h-32"
                       />
                    </div>
                    <button 
                       type="submit"
                       className="w-full py-4 bg-blue-600 text-white font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-blue-700 transition-all shadow-lg"
                    >
                       Submit Review
                    </button>
                 </form>
              </div>
           </div>

           <div className="flex-1 space-y-6">
              {reviews.length > 0 ? reviews.map(review => (
                 <div key={review.id} className="bg-white p-8 rounded-[2.5rem] border border-slate-200 hover:border-blue-200 transition-all shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                       <div>
                          <p className="font-black text-slate-900">{review.userName}</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{new Date(review.date).toLocaleDateString()}</p>
                       </div>
                       <div className="flex text-amber-500">
                          {Array.from({length: review.rating}).map((_, i) => <span key={i}>★</span>)}
                       </div>
                    </div>
                    <p className="text-slate-600 font-medium leading-relaxed italic">"{review.comment}"</p>
                 </div>
              )) : (
                 <div className="text-center py-20 bg-white rounded-[3rem] border border-dashed border-slate-300">
                    <p className="text-slate-400 font-bold uppercase text-xs tracking-widest">No reviews yet. Be the first!</p>
                 </div>
              )}
           </div>
        </div>
      </section>
    </div>
  );
};

export default TripDetail;
