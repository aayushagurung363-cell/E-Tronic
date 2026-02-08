
import React, { useState } from 'react';
import { User, DailyAction } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

interface ProgressProps {
  user: User;
}

const ProgressTracker: React.FC<ProgressProps> = ({ user }) => {
  const [actions, setActions] = useState<DailyAction[]>([
    { id: '1', label: 'Used Public Transport', points: 20, completed: false, icon: 'fa-bus' },
    { id: '2', label: 'Zero Single-use Plastic', points: 15, completed: true, icon: 'fa-bottle-water' },
    { id: '3', label: 'Composted Food Waste', points: 10, completed: false, icon: 'fa-shredder' },
    { id: '4', label: 'Planted a Sapling', points: 50, completed: false, icon: 'fa-seedling' },
    { id: '5', label: 'Shared Climate Knowledge', points: 5, completed: true, icon: 'fa-bullhorn' }
  ]);

  const [level, setLevel] = useState(4);
  const [exp, setExp] = useState(720);
  const nextLevelExp = 1000;

  const chartData = [
    { day: 'Mon', impact: 120 },
    { day: 'Tue', impact: 210 },
    { day: 'Wed', impact: 180 },
    { day: 'Thu', impact: 320 },
    { day: 'Fri', impact: 280 },
    { day: 'Sat', impact: 450 },
    { day: 'Sun', impact: 380 },
  ];

  const handleToggle = (id: string) => {
    setActions(actions.map(a => {
      if (a.id === id) {
        const newCompleted = !a.completed;
        setExp(prev => newCompleted ? prev + a.points : prev - a.points);
        return { ...a, completed: newCompleted };
      }
      return a;
    }));
  };

  const progressPercent = (exp / nextLevelExp) * 100;

  return (
    <div className="max-w-7xl mx-auto px-6 space-y-12">
      
      {/* Level Header */}
      <section className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-slate-100 flex flex-col md:flex-row items-center gap-12">
        <div className="relative">
          <div className="w-32 h-32 rounded-full border-8 border-emerald-50 flex items-center justify-center bg-white shadow-xl">
            <span className="text-4xl font-black text-emerald-600">{level}</span>
          </div>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-[10px] font-black uppercase px-3 py-1 rounded-full shadow-lg">
            Impact Level
          </div>
        </div>
        <div className="flex-grow space-y-4 text-center md:text-left">
          <h2 className="text-3xl font-black text-slate-800">Mero Paila (My Steps)</h2>
          <p className="text-slate-500 max-w-xl">
            Fantastic progress, {user.name}! You've saved approximately <span className="font-bold text-emerald-600">42kg of CO2</span> this month. Every small paila leads to a bigger mountain of change.
          </p>
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-slate-400 uppercase tracking-widest">
              <span>Path to Level {level + 1}</span>
              <span>{exp} / {nextLevelExp} EXP</span>
            </div>
            <div className="h-4 w-full bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-emerald-500 transition-all duration-1000 ease-out"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
          </div>
        </div>
        <div className="hidden lg:grid grid-cols-2 gap-4">
          <div className="bg-emerald-50 p-4 rounded-2xl text-center">
            <i className="fas fa-trophy text-emerald-600 mb-2"></i>
            <p className="text-xs font-bold text-slate-800">3 Badges</p>
          </div>
          <div className="bg-blue-50 p-4 rounded-2xl text-center">
            <i className="fas fa-leaf text-blue-600 mb-2"></i>
            <p className="text-xs font-bold text-slate-800">Rank: 242</p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Daily Actions List */}
        <div className="lg:col-span-5 space-y-6">
          <h3 className="text-xl font-bold text-slate-800 flex items-center">
            <i className="fas fa-calendar-check mr-3 text-emerald-600"></i>
            Daily Climate Habits
          </h3>
          <div className="space-y-4">
            {actions.map(action => (
              <button 
                key={action.id}
                onClick={() => handleToggle(action.id)}
                className={`w-full group flex items-center justify-between p-5 rounded-[1.5rem] border transition-all ${
                  action.completed 
                    ? 'bg-emerald-50 border-emerald-100' 
                    : 'bg-white border-slate-100 hover:border-emerald-200'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                    action.completed ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-400 group-hover:bg-emerald-100 group-hover:text-emerald-600'
                  }`}>
                    <i className={`fas ${action.icon} text-xl`}></i>
                  </div>
                  <div className="text-left">
                    <p className={`font-bold transition-all ${action.completed ? 'text-emerald-900' : 'text-slate-700'}`}>
                      {action.label}
                    </p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">+{action.points} EXP Points</p>
                  </div>
                </div>
                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                  action.completed ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-slate-200 text-transparent'
                }`}>
                  <i className="fas fa-check text-xs"></i>
                </div>
              </button>
            ))}
          </div>
          <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100">
            <h4 className="font-bold text-slate-800 mb-2">Pro Tip from Nepal Hub</h4>
            <p className="text-sm text-slate-500 italic">"Switching to an electric cookstove in Kathmandu can reduce your household emissions by up to 30% while improving indoor air quality."</p>
          </div>
        </div>

        {/* Impact Visualizer */}
        <div className="lg:col-span-7 space-y-6">
          <h3 className="text-xl font-bold text-slate-800 flex items-center">
            <i className="fas fa-chart-line mr-3 text-emerald-600"></i>
            Impact Over Time
          </h3>
          <div className="bg-white rounded-[2rem] border border-slate-100 p-8 shadow-sm h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorImpact" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 12}} 
                  dy={10}
                />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Area 
                  type="monotone" 
                  dataKey="impact" 
                  stroke="#059669" 
                  strokeWidth={4}
                  fillOpacity={1} 
                  fill="url(#colorImpact)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-100 text-center">
              <p className="text-xs font-bold text-slate-400 uppercase mb-2">Water Saved</p>
              <p className="text-2xl font-black text-blue-600">120 L</p>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-slate-100 text-center">
              <p className="text-xs font-bold text-slate-400 uppercase mb-2">Trash Diverted</p>
              <p className="text-2xl font-black text-orange-600">4.5 KG</p>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-slate-100 text-center">
              <p className="text-xs font-bold text-slate-400 uppercase mb-2">Green Travel</p>
              <p className="text-2xl font-black text-emerald-600">18 KM</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressTracker;
