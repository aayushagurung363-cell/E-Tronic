
import React, { useState, useEffect } from 'react';
import { User, PageType, DashboardFeature } from '../types';

interface HomeProps {
  onNavigate: (page: PageType, feature?: DashboardFeature) => void;
  user: User | null;
}

const Home: React.FC<HomeProps> = ({ onNavigate, user }) => {
  const [bgIndex, setBgIndex] = useState(-1);
  const [weather, setWeather] = useState({ temp: 22, aqi: 84, condition: 'Fair' });

  const sliderImages = [
    'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&q=80&w=2000',
    'https://images.unsplash.com/photo-1611516491426-03025e6043c8?auto=format&fit=crop&q=80&w=2000',
    'https://images.unsplash.com/photo-1589136142558-946f124022c4?auto=format&fit=crop&q=80&w=2000',
    'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=2000',
    'https://images.unsplash.com/photo-1520153831806-056580f14421?auto=format&fit=crop&q=80&w=2000',
    'https://images.unsplash.com/photo-1506466010722-395aa2bef877?auto=format&fit=crop&q=80&w=2000',
    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2000',
    'https://images.unsplash.com/photo-1444492417551-9ee74767729b?auto=format&fit=crop&q=80&w=2000',
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=2000',
    'https://images.unsplash.com/photo-1426604966848-d7adac402bdb?auto=format&fit=crop&q=80&w=2000'
  ];

  useEffect(() => {
    const weatherInterval = setInterval(() => {
      setWeather(prev => ({
        temp: prev.temp + (Math.random() > 0.5 ? 0.05 : -0.05),
        aqi: Math.floor(prev.aqi + (Math.random() > 0.5 ? 1 : -1)),
        condition: prev.aqi > 100 ? 'Unhealthy' : 'Fair'
      }));
    }, 5000);
    return () => clearInterval(weatherInterval);
  }, []);

  useEffect(() => {
    const startTimeout = setTimeout(() => {
      setBgIndex(0);
      const interval = setInterval(() => {
        setBgIndex((prev) => (prev + 1) % sliderImages.length);
      }, 7000);
      return () => clearInterval(interval);
    }, 7000);
    return () => clearTimeout(startTimeout);
  }, [sliderImages.length]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16 md:space-y-24">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] bg-emerald-950 min-h-[550px] md:min-h-[650px] flex items-center transition-all duration-1000">
        
        {/* Background Layer: Original */}
        <div className={`absolute inset-0 bg-emerald-950 transition-opacity duration-1000 ${bgIndex === -1 ? 'opacity-100' : 'opacity-0'}`}>
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[25rem] md:w-[40rem] h-[25rem] md:h-[40rem] bg-emerald-800/20 rounded-full blur-3xl"></div>
        </div>

        {/* Background Layer: Slider */}
        {sliderImages.map((img, idx) => (
          <div 
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out`}
            style={{ 
              backgroundImage: `linear-gradient(rgba(6, 78, 59, 0.65), rgba(6, 78, 59, 0.75)), url(${img})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: bgIndex === idx ? 0.7 : 0, 
              zIndex: bgIndex === idx ? 1 : 0
            }}
          />
        ))}

        <div className="relative z-10 w-full p-6 md:p-16 lg:p-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Main Content Area */}
          <div className="lg:col-span-8 space-y-6 md:space-y-8">
            <div className="inline-flex items-center space-x-2 bg-emerald-800/50 backdrop-blur-sm border border-emerald-700 rounded-full px-4 py-1.5 text-white">
              <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-[10px] font-bold uppercase tracking-wider">Nepal Hub Live</span>
            </div>
            
            <div className="space-y-3 md:space-y-4">
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold leading-tight text-white drop-shadow-lg">
                Protect Our <br /> 
                <span className="text-emerald-400">Nepal, Our Home.</span>
              </h1>
              <p className="text-sm md:text-lg text-emerald-100/90 leading-relaxed max-w-lg drop-shadow-md">
                From the melting glaciers of Everest to the drying wells of Terai, climate change is personal for us. Join 5,000+ Nepalis taking direct action today.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button 
                onClick={() => onNavigate(user ? 'Dashboard' : 'Auth')}
                className="bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold px-8 py-4 rounded-xl text-base transition-all transform hover:scale-105 shadow-xl shadow-emerald-500/20 active:scale-95"
              >
                Start Your Journey
              </button>
              <button 
                onClick={() => onNavigate('Reviews')}
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-bold px-8 py-4 rounded-xl text-base transition-all border border-white/20 active:scale-95"
              >
                Success Stories
              </button>
            </div>

            {/* Project Status */}
            <div className="mt-8 bg-white/10 backdrop-blur-xl border border-white/10 p-5 rounded-2xl w-full max-w-sm shadow-2xl transition-all hover:bg-white/15">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-emerald-950">
                  <i className="fas fa-mountain-city text-xl"></i>
                </div>
                <div>
                  <p className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider">Project Status</p>
                  <p className="font-bold text-white text-sm">75% Restored</p>
                </div>
              </div>
              <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
                <div className="h-full w-3/4 bg-emerald-400 rounded-full"></div>
              </div>
              <p className="mt-2 text-[10px] text-emerald-100/60 font-medium italic">Bagmati Restoration Phase II</p>
            </div>
          </div>

          {/* Local Pulse Bar - Adjusted for mobile */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end lg:-mt-32">
            <div className="backdrop-blur-md bg-white/5 md:bg-transparent border border-white/20 rounded-[1.5rem] p-4 flex flex-row lg:flex-col items-center justify-around lg:justify-start space-x-4 lg:space-x-0 lg:space-y-6 w-full max-w-[450px] lg:max-w-[140px] shadow-sm">
              <div className="hidden lg:block text-center pb-3 border-b border-white/10 w-full">
                <p className="text-[8px] font-black text-emerald-400 uppercase tracking-[0.2em] mb-1">Pulse</p>
                <div className="flex items-center justify-center text-white/80">
                  <i className="fas fa-location-dot text-[9px] mr-1 text-emerald-400"></i>
                  <span className="text-[9px] font-bold uppercase tracking-tight">KTM Hub</span>
                </div>
              </div>

              {/* Weather Item */}
              <div className="flex flex-col items-center group cursor-default">
                <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-white/5 flex items-center justify-center text-yellow-400 mb-1 group-hover:bg-white/10 transition-colors">
                  <i className="fas fa-cloud-sun text-base md:text-lg"></i>
                </div>
                <div className="text-center">
                  <span className="block text-sm md:text-lg font-black text-white leading-none">{weather.temp.toFixed(1)}°</span>
                  <span className="text-[7px] md:text-[8px] font-bold text-emerald-200 uppercase opacity-60">Temp</span>
                </div>
              </div>

              {/* AQI Item - High Visibility */}
              <div className="flex flex-col items-center group cursor-default lg:scale-110">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-1 group-hover:bg-emerald-500/20 transition-colors border border-emerald-500/20">
                  <i className="fas fa-wind text-base md:text-xl"></i>
                </div>
                <div className="text-center">
                  <span className="block text-xl md:text-3xl font-black text-white leading-none tracking-tighter">{weather.aqi}</span>
                  <span className="text-[7px] md:text-[9px] font-black text-emerald-400 uppercase">AQI Index</span>
                  <span className="block text-[6px] md:text-[7px] bg-emerald-500 text-emerald-950 px-2 py-0.5 rounded-full mt-1 font-black uppercase tracking-tighter">
                    {weather.condition}
                  </span>
                </div>
              </div>

              {/* Impact Item */}
              <div className="flex flex-col items-center group cursor-default">
                <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-white/5 flex items-center justify-center text-blue-400 mb-1 group-hover:bg-white/10 transition-colors">
                  <i className="fas fa-leaf text-base md:text-lg"></i>
                </div>
                <div className="text-center">
                  <span className="block text-sm md:text-lg font-black text-white leading-none">2.4k</span>
                  <span className="text-[7px] md:text-[8px] font-bold text-emerald-200 uppercase opacity-60">Impact</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Access Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {[
          {
            title: 'Action Dashboard',
            desc: 'Find local volunteering events, report climate negligence, and talk to our experts.',
            icon: 'fa-chart-pie',
            color: 'bg-emerald-100 text-emerald-700',
            page: 'Dashboard' as PageType,
            btn: 'Explore Tools'
          },
          {
            title: 'Impact Tracker',
            desc: 'Every small paila (step) counts. Record your actions and watch Nepal turn greener.',
            icon: 'fa-seedling',
            color: 'bg-blue-100 text-blue-700',
            page: 'Progress' as PageType,
            btn: 'Track Progress'
          },
          {
            title: 'Community Reviews',
            desc: 'Read how your fellow citizens from Kathmandu to Lumbini are making a difference.',
            icon: 'fa-comment-dots',
            color: 'bg-orange-100 text-orange-700',
            page: 'Reviews' as PageType,
            btn: 'Read Reviews'
          }
        ].map((item, i) => (
          <div key={i} className="group bg-white p-6 md:p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300">
            <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform`}>
              <i className={`fas ${item.icon}`}></i>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-3">{item.title}</h3>
            <p className="text-slate-500 mb-8 leading-relaxed text-sm">{item.desc}</p>
            <button 
              onClick={() => onNavigate(item.page)}
              className="w-full py-4 border-2 border-slate-100 rounded-xl font-bold text-slate-600 hover:bg-slate-50 hover:border-emerald-500 hover:text-emerald-600 transition-all flex items-center justify-center space-x-2 active:bg-emerald-50"
            >
              <span>{item.btn}</span>
              <i className="fas fa-arrow-right text-xs"></i>
            </button>
          </div>
        ))}
      </section>

      {/* Stats Section */}
      <section className="bg-white rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 border border-slate-100">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
          <div>
            <h2 className="text-2xl md:text-4xl font-extrabold text-slate-800 mb-6">Built for Nepal, By Nepalis.</h2>
            <div className="space-y-6">
              {[
                { t: 'Decentralized Monitoring', d: 'Reporting is anonymous and community-driven, ensuring local issues get visibility without fear.' },
                { t: 'Scientifically Sound Advice', d: 'Our AI Assistant is trained on Nepal-specific climate data, including monsoon patterns and altitude risks.' },
                { t: 'Action-Oriented', d: 'We don\'t just talk about the problem; we provide the exact tools to solve them in your neighborhood.' }
              ].map((point, i) => (
                <div key={i} className="flex space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                    <i className="fas fa-check text-sm"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm md:text-base">{point.t}</h4>
                    <p className="text-slate-500 text-xs md:text-sm">{point.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            <div className="bg-emerald-50 p-6 md:p-8 rounded-3xl text-center">
              <p className="text-3xl md:text-4xl font-black text-emerald-700">12k+</p>
              <p className="text-[10px] md:text-sm text-emerald-600/80 font-medium uppercase tracking-wider">Volunteers</p>
            </div>
            <div className="bg-blue-50 p-6 md:p-8 rounded-3xl text-center">
              <p className="text-3xl md:text-4xl font-black text-blue-700">85%</p>
              <p className="text-[10px] md:text-sm text-blue-600/80 font-medium uppercase tracking-wider">Resolved</p>
            </div>
            <div className="bg-orange-50 p-6 md:p-8 rounded-3xl text-center">
              <p className="text-3xl md:text-4xl font-black text-orange-700">45+</p>
              <p className="text-[10px] md:text-sm text-orange-600/80 font-medium uppercase tracking-wider">Projects</p>
            </div>
            <div className="bg-slate-50 p-6 md:p-8 rounded-3xl text-center">
              <p className="text-3xl md:text-4xl font-black text-slate-700">1.2M</p>
              <p className="text-[10px] md:text-sm text-slate-600/80 font-medium uppercase tracking-wider">Actions</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-emerald-500 rounded-[2rem] md:rounded-[3rem] p-8 md:p-16 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')] opacity-20"></div>
        <div className="relative z-10 max-w-2xl mx-auto space-y-6 md:space-y-8">
          <h2 className="text-3xl md:text-5xl font-black italic leading-tight">Ready to make a change?</h2>
          <p className="text-emerald-50 text-base md:text-lg">
            Whether you're a student in Butwal or a researcher in Namche, your voice matters. Join the movement that's redefining environmental stewardship in Nepal.
          </p>
          <button 
            onClick={() => onNavigate('Auth')}
            className="bg-white text-emerald-600 px-8 md:px-12 py-4 md:py-5 rounded-2xl font-black text-lg md:text-xl hover:scale-105 transition-transform shadow-2xl shadow-emerald-900/20 active:scale-95"
          >
            Create Your Profile
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;
