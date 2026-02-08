
import React, { useState, useEffect } from 'react';
import { User, PageType, DashboardFeature } from './types';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import ProgressTracker from './pages/ProgressTracker';
import Reviews from './pages/Reviews';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState<PageType>('Home');
  const [activeFeature, setActiveFeature] = useState<DashboardFeature>('Assistant');

  // Simple auth check simulation
  useEffect(() => {
    const savedUser = localStorage.getItem('climate_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('climate_user', JSON.stringify(userData));
    setCurrentPage('Dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('climate_user');
    setCurrentPage('Home');
  };

  const navigateTo = (page: PageType, feature?: DashboardFeature) => {
    if (!user && (page === 'Dashboard' || page === 'Progress')) {
      setCurrentPage('Auth');
      return;
    }
    setCurrentPage(page);
    if (feature) setActiveFeature(feature);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar 
        user={user} 
        currentPage={currentPage} 
        onNavigate={navigateTo} 
        onLogout={handleLogout} 
      />
      
      <main className="flex-grow pt-20 pb-12">
        {currentPage === 'Home' && (
          <Home onNavigate={navigateTo} user={user} />
        )}
        
        {currentPage === 'Auth' && (
          <Auth onLogin={handleLogin} />
        )}

        {currentPage === 'Dashboard' && user && (
          <Dashboard 
            user={user} 
            activeFeature={activeFeature} 
            setActiveFeature={setActiveFeature} 
          />
        )}

        {currentPage === 'Progress' && user && (
          <ProgressTracker user={user} />
        )}

        {currentPage === 'Reviews' && (
          <Reviews />
        )}
      </main>

      <footer className="bg-emerald-900 text-emerald-100 py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <i className="fas fa-leaf mr-2 text-emerald-400"></i>
              Prakriti Paila
            </h3>
            <p className="text-emerald-300 text-sm">
              Empowering Nepal's citizens to take direct, measurable action against climate change. One step at a time, for our Himalayas and our future.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => navigateTo('Home')} className="hover:text-white transition-colors">Home</button></li>
              <li><button onClick={() => navigateTo('Dashboard')} className="hover:text-white transition-colors">Dashboard</button></li>
              <li><button onClick={() => navigateTo('Progress')} className="hover:text-white transition-colors">Impact Tracker</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-white">Contact Nepal Hub</h4>
            <p className="text-sm">Kathmandu Office: Thamel, Ward 26</p>
            <p className="text-sm">Email: help@prakritipaila.org.np</p>
            <div className="flex space-x-4 mt-4">
              <i className="fab fa-facebook hover:text-white cursor-pointer"></i>
              <i className="fab fa-instagram hover:text-white cursor-pointer"></i>
              <i className="fab fa-twitter hover:text-white cursor-pointer"></i>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-emerald-800 text-center text-xs text-emerald-400">
          © {new Date().getFullYear()} Prakriti Paila - Climate Action for Nepal. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
};

export default App;
