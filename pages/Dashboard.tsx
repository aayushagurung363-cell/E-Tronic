
import React, { useState, useEffect, useRef } from 'react';
import { User, DashboardFeature, VolunteerOpportunity, Complaint } from '../types';
import { generateClimateAdvice } from '../services/geminiService';

interface DashboardProps {
  user: User;
  activeFeature: DashboardFeature;
  setActiveFeature: (f: DashboardFeature) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, activeFeature, setActiveFeature }) => {
  // --- Feature State ---
  const [vols, setVols] = useState<VolunteerOpportunity[]>([
    { id: '1', title: 'Bagmati River Cleanup', location: 'Pashupati Area, Kathmandu', date: 'Oct 15, 2023', description: 'Join our weekly initiative to restore the holy river. Tools provided.', category: 'Cleanup', joined: false },
    { id: '2', title: 'Solar Workshop for Women', location: 'Pokhara-6, Lakeside', date: 'Oct 22, 2023', description: 'Empowering local communities with renewable energy maintenance skills.', category: 'Education', joined: true },
    { id: '3', title: 'Everest Trail Waste Recovery', location: 'Namche Bazaar', date: 'Nov 05, 2023', description: 'High-altitude waste collection. Physical fitness required.', category: 'Cleanup', joined: false }
  ]);

  const [messages, setMessages] = useState<{user: string, text: string, time: string}[]>([
    { user: 'Bikram from Butwal', text: 'Has anyone else noticed the monsoon lasting longer this year?', time: '10:00 AM' },
    { user: 'Sita from Lalitpur', text: 'Definitely. My rooftop garden is struggling with the excess water.', time: '10:15 AM' },
    { user: 'Raj from Biratnagar', text: 'We should organize a localized drainage workshop!', time: '10:18 AM' }
  ]);
  const [chatInput, setChatInput] = useState('');

  const [complaints, setComplaints] = useState<Complaint[]>([
    { id: 'c1', title: 'Illegal River Sand Extraction', location: 'Trishuli Riverbed', timestamp: '2 hours ago', description: 'Heavy machinery seen extracting sand at night, causing erosion.', status: 'Investigating' },
    { id: 'c2', title: 'Urban Tree Felling', location: 'Hattisar, Kathmandu', timestamp: '1 day ago', description: 'Large heritage trees cut down for parking without permits.', status: 'Resolved' }
  ]);
  const [newComplaint, setNewComplaint] = useState({ title: '', location: '', desc: '' });

  const [aiChat, setAiChat] = useState<{role: 'user' | 'ai', content: string}[]>([
    { role: 'ai', content: `Namaste ${user.name}! I am Aama Prakriti. How can I help you take a green 'paila' (step) today in ${user.area}?` }
  ]);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [aiChat]);

  const handleAiAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiInput.trim()) return;

    const userMsg = aiInput;
    setAiInput('');
    setAiChat(prev => [...prev, { role: 'user', content: userMsg }]);
    setAiLoading(true);

    const response = await generateClimateAdvice(userMsg, user.area);
    setAiChat(prev => [...prev, { role: 'ai', content: response || 'I lost connection to the Himalayas...' }]);
    setAiLoading(false);
  };

  const FeatureIcon = ({ f, icon, label }: { f: DashboardFeature, icon: string, label: string }) => (
    <button 
      onClick={() => setActiveFeature(f)}
      className={`flex-shrink-0 flex flex-row lg:flex-col items-center justify-center px-6 lg:px-4 py-3 lg:py-4 rounded-2xl lg:rounded-3xl transition-all space-x-3 lg:space-x-0 ${
        activeFeature === f 
          ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-200 lg:scale-105' 
          : 'bg-white text-slate-400 hover:text-emerald-600 border border-slate-100'
      }`}
    >
      <i className={`fas ${icon} text-lg lg:text-2xl lg:mb-2`}></i>
      <span className="text-[10px] font-bold uppercase tracking-widest whitespace-nowrap">{label}</span>
    </button>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
      
      {/* Sidebar Controls - Optimized for Mobile Scrolling */}
      <aside className="lg:col-span-1 flex lg:flex-col gap-3 lg:gap-4 sticky top-20 md:top-24 z-30 lg:z-10 bg-slate-50/80 backdrop-blur-md lg:bg-transparent -mx-4 px-4 lg:mx-0 lg:px-0 py-3 lg:py-2 overflow-x-auto no-scrollbar lg:overflow-visible">
        <FeatureIcon f="Assistant" icon="fa-robot" label="AI Help" />
        <FeatureIcon f="Volunteer" icon="fa-hands-holding-circle" label="Join" />
        <FeatureIcon f="Chat" icon="fa-comments" label="Chat" />
        <FeatureIcon f="Complain" icon="fa-triangle-exclamation" label="Report" />
      </aside>

      {/* Main Feature Content */}
      <section className="lg:col-span-11 bg-white rounded-[1.5rem] md:rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden flex flex-col min-h-[500px] md:min-h-[600px]">
        
        {/* Header Area */}
        <div className="p-6 md:p-8 border-b border-slate-50 bg-slate-50/50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex-grow">
            <h2 className="text-xl md:text-2xl font-black text-slate-800 flex items-center">
              {activeFeature === 'Volunteer' && <><i className="fas fa-hands-holding-circle mr-3 text-emerald-600"></i> Local Volunteering</>}
              {activeFeature === 'Chat' && <><i className="fas fa-comments mr-3 text-emerald-600"></i> Community Dialogue</>}
              {activeFeature === 'Complain' && <><i className="fas fa-triangle-exclamation mr-3 text-red-500"></i> Complaint Box</>}
              {activeFeature === 'Assistant' && <><i className="fas fa-robot mr-3 text-emerald-600"></i> Aama Prakriti AI</>}
            </h2>
            <p className="text-slate-500 text-xs md:text-sm mt-1 max-w-xl">
              {activeFeature === 'Volunteer' && 'Join active environmental projects across Nepal.'}
              {activeFeature === 'Chat' && 'Real-time discussions with your neighbors and fellow activists.'}
              {activeFeature === 'Complain' && 'Report issues safely. We bridge the gap to authorities.'}
              {activeFeature === 'Assistant' && 'Personalized climate guidance for your specific context in Nepal.'}
            </p>
          </div>
          {activeFeature === 'Volunteer' && (
            <div className="flex bg-white rounded-full p-1 border border-slate-200 shadow-sm">
              <button className="px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-black uppercase">Active</button>
              <button className="px-4 py-1.5 rounded-full text-slate-400 text-[10px] font-black uppercase hover:text-slate-600">Past</button>
            </div>
          )}
        </div>

        <div className="flex-grow p-6 md:p-8">
          
          {/* 1. VOLUNTEER FEATURE */}
          {activeFeature === 'Volunteer' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                {vols.map(vol => (
                  <div key={vol.id} className="bg-slate-50 rounded-2xl md:rounded-3xl p-5 md:p-6 border border-slate-100 hover:border-emerald-200 transition-all flex flex-col h-full">
                    <div className="flex justify-between items-start mb-4">
                      <span className="bg-emerald-100 text-emerald-700 text-[9px] font-black uppercase px-3 py-1 rounded-full">
                        {vol.category}
                      </span>
                      <span className="text-[10px] text-slate-400 font-medium italic">{vol.date}</span>
                    </div>
                    <h4 className="text-lg md:text-xl font-bold text-slate-800 mb-2">{vol.title}</h4>
                    <p className="text-slate-500 text-xs md:text-sm mb-6 flex-grow">{vol.description}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-200/50 mt-auto">
                      <div className="flex items-center text-[10px] text-slate-400">
                        <i className="fas fa-location-dot mr-1.5 text-emerald-500"></i>
                        {vol.location}
                      </div>
                      <button 
                        onClick={() => {
                          setVols(vols.map(v => v.id === vol.id ? {...v, joined: !v.joined} : v));
                        }}
                        className={`px-4 md:px-6 py-2 rounded-xl text-xs font-bold transition-all active:scale-95 ${
                          vol.joined 
                            ? 'bg-emerald-100 text-emerald-700' 
                            : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg shadow-emerald-200'
                        }`}
                      >
                        {vol.joined ? 'Joined ✓' : 'Join Action'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 2. CHAT FEATURE */}
          {activeFeature === 'Chat' && (
            <div className="flex flex-col h-full max-h-[450px] md:max-h-[500px]">
              <div className="flex-grow overflow-y-auto space-y-4 pr-2 mb-6 custom-scrollbar">
                {messages.map((m, i) => (
                  <div key={i} className="flex flex-col items-start max-w-[90%] md:max-w-[80%]">
                    <div className="flex items-center space-x-2 mb-1 px-1">
                      <span className="text-[9px] font-black text-emerald-600 uppercase">{m.user}</span>
                      <span className="text-[9px] text-slate-300 font-medium">{m.time}</span>
                    </div>
                    <div className="bg-slate-100 p-4 rounded-2xl rounded-tl-none text-slate-700 text-xs md:text-sm shadow-sm">
                      {m.text}
                    </div>
                  </div>
                ))}
              </div>
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!chatInput) return;
                  setMessages([...messages, { user: user.name + ' (You)', text: chatInput, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }]);
                  setChatInput('');
                }}
                className="flex items-center space-x-3 md:space-x-4 pt-4 border-t border-slate-100"
              >
                <input 
                  type="text" 
                  className="flex-grow bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl px-4 md:px-6 py-3 md:py-4 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all"
                  placeholder="Share an observation..."
                  value={chatInput}
                  onChange={e => setChatInput(e.target.value)}
                />
                <button className="w-12 h-12 md:w-14 md:h-14 bg-emerald-600 text-white rounded-xl md:rounded-2xl shadow-lg shadow-emerald-200 hover:scale-105 active:scale-95 transition-all flex items-center justify-center">
                  <i className="fas fa-paper-plane text-sm md:text-base"></i>
                </button>
              </form>
            </div>
          )}

          {/* 3. COMPLAIN FEATURE */}
          {activeFeature === 'Complain' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              <div className="space-y-6">
                <h4 className="font-bold text-slate-800 text-base md:text-lg">Anonymous Report</h4>
                <div className="space-y-4">
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Issue Title</label>
                    <input 
                      type="text" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm"
                      placeholder="e.g. Toxic waste dumping"
                      value={newComplaint.title}
                      onChange={e => setNewComplaint({...newComplaint, title: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Specific Location</label>
                    <input 
                      type="text" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm"
                      placeholder="e.g. Ward 4, Riverside"
                      value={newComplaint.location}
                      onChange={e => setNewComplaint({...newComplaint, location: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Incident Details</label>
                    <textarea 
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 h-24 text-sm"
                      placeholder="Explain what's happening..."
                      value={newComplaint.desc}
                      onChange={e => setNewComplaint({...newComplaint, desc: e.target.value})}
                    ></textarea>
                  </div>
                  <button 
                    onClick={() => {
                      if (!newComplaint.title) return;
                      setComplaints([{
                        id: Date.now().toString(),
                        title: newComplaint.title,
                        location: newComplaint.location,
                        timestamp: 'Just now',
                        description: newComplaint.desc,
                        status: 'Pending'
                      }, ...complaints]);
                      setNewComplaint({title: '', location: '', desc: ''});
                      alert("Recorded anonymously.");
                    }}
                    className="w-full bg-red-500 text-white font-black py-4 rounded-xl hover:bg-red-600 transition-all shadow-xl shadow-red-200 active:scale-95"
                  >
                    Submit Report
                  </button>
                </div>
              </div>
              <div className="bg-slate-50 rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8 border border-slate-100 h-full max-h-[400px] overflow-y-auto">
                <h4 className="font-bold text-slate-800 mb-6 text-sm uppercase tracking-widest">Community Watch</h4>
                <div className="space-y-4">
                  {complaints.map(c => (
                    <div key={c.id} className="bg-white p-4 md:p-5 rounded-xl md:rounded-2xl shadow-sm border border-slate-100">
                      <div className="flex justify-between items-start mb-2">
                        <h5 className="font-bold text-slate-800 text-xs md:text-sm">{c.title}</h5>
                        <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-full ${
                          c.status === 'Resolved' ? 'bg-emerald-100 text-emerald-700' : 'bg-orange-100 text-orange-700'
                        }`}>
                          {c.status}
                        </span>
                      </div>
                      <p className="text-[9px] text-slate-400 mb-2 italic">{c.location} • {c.timestamp}</p>
                      <p className="text-[11px] text-slate-500 leading-relaxed line-clamp-2">{c.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 4. AI ASSISTANT FEATURE */}
          {activeFeature === 'Assistant' && (
            <div className="flex flex-col h-full max-h-[500px] md:max-h-[600px] relative">
              <div className="flex-grow overflow-y-auto space-y-4 md:space-y-6 pr-2 mb-6 custom-scrollbar">
                {aiChat.map((m, i) => (
                  <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[90%] md:max-w-[85%] p-4 md:p-5 rounded-2xl md:rounded-3xl ${
                      m.role === 'user' 
                        ? 'bg-emerald-600 text-white rounded-tr-none' 
                        : 'bg-emerald-50 text-emerald-900 border border-emerald-100 rounded-tl-none shadow-sm'
                    }`}>
                      <div className="text-xs md:text-sm prose prose-sm max-w-none prose-emerald">
                        {m.content.split('\n').map((line, idx) => (
                          <p key={idx} className="mb-2 leading-relaxed">{line}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
                {aiLoading && (
                  <div className="flex justify-start">
                    <div className="bg-emerald-50 p-4 rounded-2xl rounded-tl-none animate-pulse flex space-x-2">
                      <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce"></div>
                      <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
                      <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              <div className="pt-4 mt-auto border-t border-slate-100 bg-white sticky bottom-0">
                <form onSubmit={handleAiAsk} className="relative">
                  <input 
                    type="text" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-full px-6 md:px-8 py-3 md:py-5 pr-16 md:pr-24 focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all text-xs md:text-sm text-slate-700"
                    placeholder="Ask about crops or air quality..."
                    value={aiInput}
                    onChange={e => setAiInput(e.target.value)}
                    disabled={aiLoading}
                  />
                  <button 
                    disabled={aiLoading || !aiInput.trim()}
                    className="absolute right-1.5 top-1.5 bottom-1.5 bg-emerald-600 text-white rounded-full px-4 md:px-6 py-1.5 shadow-lg shadow-emerald-200 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100 transition-all font-bold text-[10px] md:text-xs"
                  >
                    Ask
                  </button>
                </form>
                <div className="flex flex-wrap gap-2 mt-4 pb-2">
                  {['Glacier risks', 'Air quality KTM', 'Composting tips'].map(q => (
                    <button 
                      key={q}
                      onClick={() => setAiInput(q)}
                      className="text-[9px] font-black uppercase text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full hover:bg-emerald-100 transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>
      </section>
    </div>
  );
};

export default Dashboard;
