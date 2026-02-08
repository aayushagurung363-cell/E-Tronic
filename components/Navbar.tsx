
import React, { useState } from 'react';
import { User, PageType, DashboardFeature } from '../types';

interface NavbarProps {
  user: User | null;
  currentPage: PageType;
  onNavigate: (page: PageType, feature?: DashboardFeature) => void;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, currentPage, onNavigate, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);

  const NavItem = ({ page, label, icon }: { page: PageType, label: string, icon: string }) => (
    <button
      onClick={() => {
        onNavigate(page);
        setIsOpen(false);
      }}
      className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 ${
        currentPage === page 
          ? 'bg-emerald-600 text-white shadow-lg' 
          : 'text-slate-600 hover:bg-emerald-50 hover:text-emerald-700'
      }`}
    >
      <i className={`fas ${icon}`}></i>
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between bg-white/90 backdrop-blur-md rounded-2xl shadow-sm border border-slate-100 px-6 py-3">
        {/* Logo */}
        <button 
          onClick={() => onNavigate('Home')}
          className="flex items-center space-x-2 group"
        >
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-emerald-200 shadow-lg group-hover:rotate-12 transition-transform">
            <i className="fas fa-leaf text-xl"></i>
          </div>
          <div className="flex flex-col items-start leading-none">
            <span className="text-xl font-extrabold text-slate-800">Prakriti Paila</span>
            <span className="text-[10px] tracking-widest text-emerald-600 font-bold uppercase">Nepal Hub</span>
          </div>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-1">
          <NavItem page="Home" label="Home" icon="fa-house" />
          <NavItem page="Dashboard" label="Dashboard" icon="fa-chart-pie" />
          <NavItem page="Progress" label="My Impact" icon="fa-seedling" />
          <NavItem page="Reviews" label="Stories" icon="fa-comment-dots" />
        </div>

        {/* User Profile / Auth */}
        <div className="hidden md:flex items-center space-x-4 border-l pl-6 ml-4">
          {user ? (
            <div className="flex items-center space-x-3">
              <div className="text-right hidden lg:block">
                <p className="text-sm font-bold text-slate-800">{user.name}</p>
                <p className="text-[10px] text-emerald-600 font-medium">{user.area}</p>
              </div>
              <button 
                onClick={onLogout}
                className="w-10 h-10 rounded-full bg-slate-100 text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors flex items-center justify-center"
              >
                <i className="fas fa-right-from-bracket"></i>
              </button>
            </div>
          ) : (
            <button 
              onClick={() => onNavigate('Auth')}
              className="bg-emerald-600 text-white px-6 py-2 rounded-xl font-semibold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200"
            >
              Sign Up
            </button>
          )}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-slate-600 p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          <i className={`fas ${isOpen ? 'fa-xmark' : 'fa-bars'} text-2xl`}></i>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-2 bg-white rounded-2xl shadow-xl border border-slate-100 p-4 space-y-2 animate-in slide-in-from-top duration-300">
          <NavItem page="Home" label="Home" icon="fa-house" />
          <NavItem page="Dashboard" label="Dashboard" icon="fa-chart-pie" />
          <NavItem page="Progress" label="My Impact" icon="fa-seedling" />
          <NavItem page="Reviews" label="Stories" icon="fa-comment-dots" />
          <div className="pt-4 border-t mt-4 flex flex-col space-y-2">
            {user ? (
              <>
                <div className="px-4 py-2">
                  <p className="font-bold text-slate-800">{user.name}</p>
                  <p className="text-xs text-slate-500">{user.area}</p>
                </div>
                <button 
                  onClick={onLogout}
                  className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg flex items-center"
                >
                  <i className="fas fa-right-from-bracket mr-2"></i>
                  Log Out
                </button>
              </>
            ) : (
              <button 
                onClick={() => {
                  onNavigate('Auth');
                  setIsOpen(false);
                }}
                className="w-full bg-emerald-600 text-white px-4 py-3 rounded-xl font-bold text-center"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
