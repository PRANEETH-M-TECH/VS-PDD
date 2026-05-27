import React from 'react';
import { ShieldCheck, Activity, Award } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PostureIllustration } from '../components/PostureIllustration';

export const LandingScreen = () => {
  const { navigateTo } = useApp();

  return (
    <div className="flex flex-col items-center justify-between min-h-screen px-6 py-12 max-w-md mx-auto page-enter page-enter-active">
      {/* Header section */}
      <div className="flex flex-col items-center text-center mt-6">
        <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-brand-500/10 border border-brand-500/20 mb-4 animate-bounce-slow shadow-lg shadow-brand-500/15">
          <ShieldCheck size={28} className="text-brand-400" />
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-brand-100 to-brand-400 bg-clip-text text-transparent">
          IntelliBag
        </h1>
        <p className="text-xs font-semibold text-brand-400 uppercase tracking-widest mt-1">
          Smart Spine Shield
        </p>
      </div>

      {/* Main posture interactive animation container */}
      <div className="my-8 w-full flex flex-col items-center">
        {/* Render our posture illustration showing the heavy backpack posture risk */}
        <PostureIllustration 
          isOverloaded={true} 
          currentWeight={7.2} 
          safeLimit={4.5} 
        />
        <p className="text-center text-slate-400 text-xs mt-3 px-6 leading-relaxed">
          *Heavy backpacks pull the shoulders backward, forcing a forward lean that leads to severe lumbar strains.
        </p>
      </div>

      {/* Informational Cards */}
      <div className="w-full space-y-4">
        <div className="text-center">
          <h2 className="text-lg font-bold text-slate-100">
            Smart Monitoring for Safe Backpack Usage
          </h2>
          <p className="text-slate-400 text-xs mt-2 leading-relaxed px-4">
            IntelliBag helps monitor backpack weight in real time and alerts students when unsafe load conditions are detected.
          </p>
        </div>

        {/* Highlight features */}
        <div className="grid grid-cols-2 gap-3 mt-4">
          <div className="glass-panel p-3.5 rounded-2xl flex items-center gap-3">
            <div className="p-2 bg-emerald-500/10 rounded-xl">
              <Activity size={18} className="text-emerald-400" />
            </div>
            <div>
              <p className="text-[10px] text-slate-500 font-bold uppercase">Real-Time</p>
              <p className="text-xs font-bold text-slate-200">IoT Telemetry</p>
            </div>
          </div>
          
          <div className="glass-panel p-3.5 rounded-2xl flex items-center gap-3">
            <div className="p-2 bg-brand-500/10 rounded-xl">
              <Award size={18} className="text-brand-400" />
            </div>
            <div>
              <p className="text-[10px] text-slate-500 font-bold uppercase">Safe Limit</p>
              <p className="text-xs font-bold text-slate-200">10% Body Rule</p>
            </div>
          </div>
        </div>

        {/* Primary Action Button */}
        <button
          onClick={() => navigateTo('CONNECTION')}
          className="w-full mt-6 bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 text-white font-semibold py-4 px-6 rounded-2xl shadow-xl shadow-brand-600/20 active:scale-[0.98] transition-all duration-150 flex items-center justify-center gap-2 group"
        >
          <span>Get Started</span>
          <svg 
            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};
