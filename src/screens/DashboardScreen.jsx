import React from 'react';
import { 
  Wifi, 
  ShieldAlert, 
  ShieldCheck, 
  Weight, 
  User, 
  Info, 
  TrendingUp, 
  Sliders, 
  ArrowRight,
  TrendingDown
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PostureIllustration } from '../components/PostureIllustration';
import { WeightChart } from '../components/WeightChart';

export const DashboardScreen = () => {
  const { 
    activeProfile, 
    currentWeight, 
    weightHistory, 
    deviceConfig, 
    simulatedTargetWeight,
    updateSimulatedWeight,
    navigateTo 
  } = useApp();

  // If no profile active, redirect to profiles screen
  if (!activeProfile) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center p-6">
        <p className="text-slate-400">Loading profile configuration...</p>
        <button 
          onClick={() => navigateTo('USER_SELECTION')}
          className="mt-4 px-4 py-2 bg-brand-500 rounded-xl text-xs font-bold"
        >
          Select Profile
        </button>
      </div>
    );
  }

  const safeLimit = activeProfile.safeWeightLimit;
  const isOverloaded = currentWeight > safeLimit;

  // Compute load ratio for progress dials
  const loadPercentage = Math.min(100, Math.round((currentWeight / safeLimit) * 100));

  return (
    <div className="flex flex-col min-h-screen px-4 pt-6 pb-28 max-w-md mx-auto page-enter page-enter-active space-y-5">
      
      {/* Top Profile & Connection Bar */}
      <div className="flex items-center justify-between glass-panel px-4 py-3 rounded-2xl">
        <div 
          onClick={() => navigateTo('USER_SELECTION')}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-full bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400 font-bold text-xs uppercase shadow-sm">
            {activeProfile.name.charAt(0)}
          </div>
          <div>
            <p className="text-[9px] text-slate-500 font-bold uppercase">Active User</p>
            <p className="text-xs font-extrabold text-slate-200 group-hover:text-brand-400 transition-colors flex items-center gap-0.5">
              {activeProfile.name} <ArrowRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="text-right">
            <p className="text-[9px] text-slate-500 font-bold uppercase">Connection</p>
            <p className="text-[10px] font-bold text-slate-300">
              {deviceConfig.isDemoMode ? 'Simulator' : `ID: ${deviceConfig.channelId}`}
            </p>
          </div>
          <div className="relative flex items-center justify-center">
            <span className={`w-2.5 h-2.5 rounded-full ${isOverloaded ? 'bg-red-500' : 'bg-emerald-500'} relative`}>
              <span className={`absolute inset-0 rounded-full animate-ping opacity-75 ${isOverloaded ? 'bg-red-500' : 'bg-emerald-500'}`} />
            </span>
          </div>
        </div>
      </div>

      {/* DYNAMIC ALERT BANNER */}
      <div 
        className={`p-4 rounded-2xl border transition-all duration-500 ${
          isOverloaded 
            ? 'bg-red-950/20 border-red-500/30 text-red-400 glow-red animate-pulse'
            : 'bg-emerald-950/20 border-emerald-500/20 text-emerald-400'
        }`}
      >
        <div className="flex gap-3 items-start">
          <div className={`p-2.5 rounded-xl shrink-0 ${
            isOverloaded ? 'bg-red-500/10 text-red-400' : 'bg-emerald-500/10 text-emerald-400'
          }`}>
            {isOverloaded ? <ShieldAlert size={22} className="animate-wiggle" /> : <ShieldCheck size={22} />}
          </div>
          <div className="text-xs">
            <h4 className="font-extrabold text-sm uppercase tracking-wide">
              {isOverloaded ? 'Posture Overload Warning!' : 'Safe Load Status'}
            </h4>
            <p className="text-slate-400 mt-1 leading-relaxed">
              {isOverloaded 
                ? 'Backpack weight exceeds safe limit! Heavy spinal compression detected. Please remove some items immediately.' 
                : 'Backpack load is perfectly balanced and safe. Spine alignment is normal. Good job!'}
            </p>
          </div>
        </div>
      </div>

      {/* ILLUSTRATION CONTAINER */}
      <div className="glass-panel p-4 rounded-3xl flex flex-col items-center justify-center">
        <PostureIllustration 
          isOverloaded={isOverloaded} 
          currentWeight={currentWeight} 
          safeLimit={safeLimit} 
        />
      </div>

      {/* DASHBOARD GAUGES & METRICS */}
      <div className="grid grid-cols-2 gap-4">
        {/* Metric 1: Current Bag Weight */}
        <div className="glass-panel p-4 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start">
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Bag Weight</span>
              <Weight size={14} className="text-slate-400" />
            </div>
            <h3 className="text-2xl font-black text-slate-100 mt-2 flex items-baseline gap-0.5">
              {currentWeight.toFixed(2)} <span className="text-xs font-semibold text-slate-400">kg</span>
            </h3>
          </div>
          <div className="mt-3">
            <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-500 ${
                  isOverloaded ? 'bg-red-500' : 'bg-brand-500'
                }`}
                style={{ width: `${loadPercentage}%` }}
              />
            </div>
            <span className="text-[9px] text-slate-500 font-bold uppercase mt-1.5 block">
              {loadPercentage}% of maximum capacity
            </span>
          </div>
        </div>

        {/* Metric 2: Safe Posture Limit */}
        <div className="glass-panel p-4 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start">
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Your Limit</span>
              <User size={14} className="text-slate-400" />
            </div>
            <h3 className="text-2xl font-black text-brand-400 mt-2 flex items-baseline gap-0.5">
              {safeLimit.toFixed(2)} <span className="text-xs font-semibold text-slate-400">kg</span>
            </h3>
          </div>
          <div className="mt-3">
            <span className="text-[9px] text-slate-500 font-bold uppercase block">
              Basis: 10% Body Rule
            </span>
            <span className="text-[10px] text-slate-400 font-semibold block mt-0.5">
              Body weight: {activeProfile.weight} kg
            </span>
          </div>
        </div>
      </div>

      {/* GRAPH TIMELINE */}
      <div className="glass-panel p-4 rounded-2xl">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-1.5">
          <TrendingUp size={14} className="text-brand-400" /> Real-time Load History
        </h4>
        <WeightChart 
          data={weightHistory} 
          safeLimit={safeLimit} 
          isOverloaded={isOverloaded} 
        />
        <div className="flex justify-between text-[9px] text-slate-500 font-bold uppercase mt-1 px-1">
          <span className="flex items-center gap-0.5"><TrendingDown size={10} /> Auto-scales</span>
          <span>15s live polling</span>
        </div>
      </div>

      {/* SIMULATOR SLIDER CONTROLS (Only visible in Demo Mode) */}
      {deviceConfig.isDemoMode && (
        <div className="glass-panel p-4 rounded-2xl border border-brand-500/20 bg-brand-950/5 animate-pulse-slow">
          <h4 className="text-xs font-bold text-brand-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Sliders size={14} /> Telemetry Simulator Controls
          </h4>
          <p className="text-[10px] text-slate-400 leading-relaxed mb-4">
            Slide the control below to change the simulated backpack weight and verify the real-time threshold alert mechanics.
          </p>
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-slate-300">Simulated weight</span>
              <span className={`font-black px-2 py-0.5 rounded ${isOverloaded ? 'bg-red-500/20 text-red-400' : 'bg-brand-500/20 text-brand-400'}`}>
                {simulatedTargetWeight.toFixed(2)} kg
              </span>
            </div>
            <input
              type="range"
              min="0.5"
              max={(safeLimit * 2).toFixed(1)}
              step="0.1"
              value={simulatedTargetWeight}
              onChange={(e) => updateSimulatedWeight(parseFloat(e.target.value))}
              className="w-full accent-brand-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[9px] text-slate-500 font-bold uppercase mt-1">
              <span>0.5 kg</span>
              <span className="text-red-400/80">Safe Limit ({safeLimit}kg)</span>
              <span>{(safeLimit * 2).toFixed(1)} kg</span>
            </div>
          </div>
        </div>
      )}

      {/* POSTURE TIPS BANNER */}
      <div className="glass-panel p-4.5 rounded-2xl flex gap-3.5 bg-slate-900/40">
        <Info size={18} className="text-slate-500 mt-0.5 shrink-0" />
        <div className="text-[10px] leading-relaxed text-slate-400">
          <p className="font-bold text-slate-300 uppercase tracking-wider text-[9px] mb-1">Ergonomic Guidelines</p>
          <ul className="list-disc pl-3.5 space-y-1">
            <li>Pack heavier objects close to your back (center of mass).</li>
            <li>Wear both shoulder straps, padded and adjusted snugly.</li>
            <li>Adjust straps so the bottom of the bag rests on your waist.</li>
          </ul>
        </div>
      </div>

    </div>
  );
};
