
import React, { useState } from 'react';
import { User } from '../types';

interface AuthProps {
  onLogin: (user: User) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    area: 'Kathmandu'
  });

  const nepalAreas = [
    'Kathmandu', 'Lalitpur', 'Bhaktapur', 'Pokhara', 'Lumbini', 'Bharatpur', 
    'Biratnagar', 'Janakpur', 'Butwal', 'Dharan', 'Itahari', 'Hetauda', 'Nepalgunj',
    'Solukhumbu (Everest Region)', 'Mustang', 'Chitwan', 'Other'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({
      name: formData.name || 'Citizen Scientist',
      email: formData.email,
      age: parseInt(formData.age) || 25,
      area: formData.area
    });
  };

  return (
    <div className="max-w-md mx-auto px-6 py-12">
      <div className="bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden">
        <div className="p-12">
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-3xl flex items-center justify-center text-3xl mx-auto mb-4">
              <i className="fas fa-id-card"></i>
            </div>
            <h2 className="text-3xl font-black text-slate-800">
              {isLogin ? 'Welcome Back!' : 'Join the Movement'}
            </h2>
            <p className="text-slate-500 mt-2">Your climate journey in Nepal starts here.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. Ram Prasad"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Age</label>
                    <input 
                      type="number" 
                      required
                      placeholder="e.g. 21"
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all"
                      value={formData.age}
                      onChange={e => setFormData({...formData, age: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Area</label>
                    <select 
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all"
                      value={formData.area}
                      onChange={e => setFormData({...formData, area: e.target.value})}
                    >
                      {nepalAreas.map(area => <option key={area} value={area}>{area}</option>)}
                    </select>
                  </div>
                </div>
              </>
            )}
            
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
              <input 
                type="email" 
                required
                placeholder="ram@paila.org.np"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-emerald-600 text-white font-black py-4 rounded-2xl text-lg hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-200 mt-4"
            >
              {isLogin ? 'Sign in' : 'Create Profile'}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t text-center">
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-emerald-600 font-bold hover:underline"
            >
              {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
