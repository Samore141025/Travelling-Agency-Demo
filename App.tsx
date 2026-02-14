
import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Trips from './pages/Trips';
import TripDetail from './pages/TripDetail';
import Booking from './pages/Booking';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Admin from './pages/Admin';
import AIChat from './components/AIChat';
import { storageService } from './services/storageService';
import { Trip, User, Booking as BookingType } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedTripId, setSelectedTripId] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [bookings, setBookings] = useState<BookingType[]>([]);
  const [searchParams, setSearchParams] = useState<{from: string, to: string, fromState?: string, toState?: string} | undefined>();

  useEffect(() => {
    storageService.init();
    setTrips(storageService.getTrips());
    setBookings(storageService.getBookings());
    setUser(storageService.getCurrentUser());
  }, []);

  const refreshData = () => {
    setTrips(storageService.getTrips());
    setBookings(storageService.getBookings());
  };

  const navigateTo = (page: string, id?: string) => {
    setCurrentPage(page);
    if (id) setSelectedTripId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    storageService.setCurrentUser(null);
    setUser(null);
    navigateTo('home');
  };

  const featuredTrips = useMemo(() => trips.filter(t => t.featured).slice(0, 4), [trips]);
  const selectedTrip = useMemo(() => trips.find(t => t.id === selectedTripId), [trips, selectedTripId]);
  const userBookings = useMemo(() => user ? bookings.filter(b => b.userId === user.id) : [], [user, bookings]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home 
          featuredTrips={featuredTrips} 
          onNavigate={navigateTo} 
          onSearch={(params) => { setSearchParams(params); navigateTo('trips'); }} 
        />;
      case 'trips':
        return <Trips 
          trips={trips} 
          onNavigate={navigateTo} 
          initialFilters={searchParams} 
        />;
      case 'trip':
        if (selectedTrip) {
          return (
            <TripDetail trip={selectedTrip} onBook={() => user ? navigateTo('booking') : navigateTo('login')} />
          );
        }
        return <Trips trips={trips} onNavigate={navigateTo} />;
      case 'booking':
        if (user && selectedTrip) {
          return (
            <Booking 
              trip={selectedTrip} 
              user={user} 
              onCancel={() => navigateTo('trip', selectedTrip.id)}
              onSuccess={() => { refreshData(); navigateTo('dashboard'); }}
            />
          );
        }
        setTimeout(() => navigateTo('login'), 0);
        return null;
      case 'dashboard':
        if (user) {
          return (
            <Dashboard user={user} bookings={userBookings} allTrips={trips} onNavigate={navigateTo} />
          );
        }
        setTimeout(() => navigateTo('login'), 0);
        return null;
      case 'login':
        return <Login onLogin={(u) => { setUser(u); navigateTo('home'); }} onNavigate={navigateTo} />;
      case 'admin':
        if (user?.role === 'admin') {
          return (
            <Admin trips={trips} bookings={bookings} users={storageService.getUsers()} onRefresh={refreshData} />
          );
        }
        setTimeout(() => navigateTo('home'), 0);
        return null;
      default:
        return <Home featuredTrips={featuredTrips} onNavigate={navigateTo} onSearch={(params) => { setSearchParams(params); navigateTo('trips'); }} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen selection:bg-blue-600 selection:text-white">
      <Header user={user} onLogout={handleLogout} onNavigate={navigateTo} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer />
      <AIChat trips={trips} />
    </div>
  );
};

export default App;
