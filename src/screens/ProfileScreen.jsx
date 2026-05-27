import React, { useState } from 'react';
import { User, Weight, Calendar, ShieldCheck, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ProfileScreen = () => {
  const { saveProfile, navigateTo, profiles } = useApp();
  const [name, setName] = useState('');
  const [weight, setWeight] = useState('60');
  const [age, setAge] = useState('');
  const [error, setError] = useState('');

  // Live posture computation: safe weight is 10% of body weight
  const safeWeight = weight && !isNaN(parseFloat(weight)) 
    ? (parseFloat(weight) * 0.1).toFixed(2) 
    : '0.00';

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please provide a name.');
      return;
    }

    const parsedWeight = parseFloat(weight);
    if (isNaN(parsedWeight) || parsedWeight <= 0) {
      setError('Please enter a valid body weight.');
      return;
    }

    const success = saveProfile(name, weight, age);
    if (!success) {
      setError('An error occurred. Check inputs.');
    }
  };

  return (
    <div className="flex flex-col min-h-screen px-6 py-12 max-w-md mx-auto justify-between page-enter page-enter-active">
      {/* Header */}
      <div>
        {profiles.length > 0 && (
          <button 
            onClick={() => navigateTo('USER_SELECTION')}
            className="flex items-center gap-1 text-slate-500 hover:text-slate-300 transition-colors text-xs font-bold uppercase mb-8"
          >
            <ArrowLeft size={14} /> Back
          </button>
        )}

        <h2 className="text-2xl font-extrabold text-slate-100 tracking-tight">
          Create Profile
        </h2>
        <p className="text-slate-400 text-xs mt-1.5 leading-relaxed">
          Create a personalized posture profile. Safe load thresholds are customized precisely to your body metrics.
        </p>
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="w-full space-y-4 my-6">
        
        {/* Name Input */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">
            User Name
          </label>
          <div className="relative flex items-center">
            <span className="absolute left-4 text-slate-500">
              <User size={16} />
            </span>
            <input
              type="text"
              placeholder="e.g. Liam Smith"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full glass-input pl-11 text-sm font-semibold"
            />
          </div>
        </div>

        {/* Age and Body Weight Grid */}
        <div className="grid grid-cols-2 gap-4">
          {/* Age Input */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">
              Age (Optional)
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-4 text-slate-500">
                <Calendar size={16} />
              </span>
              <input
                type="text"
                placeholder="e.g. 14"
                value={age}
                onChange={(e) => setAge(e.target.value.replace(/\D/g, ''))}
                className="w-full glass-input pl-11 text-sm"
              />
            </div>
          </div>

          {/* Body Weight Input */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">
              Body Weight (kg)
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-4 text-slate-500">
                <Weight size={16} />
              </span>
              <input
                type="number"
                placeholder="e.g. 50"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                min="5"
                max="250"
                className="w-full glass-input pl-11 text-sm font-bold"
              />
            </div>
          </div>
        </div>

        {/* Body Weight Slider Helper */}
        <div className="flex flex-col gap-1 px-1">
          <input
            type="range"
            min="20"
            max="120"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full accent-brand-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[9px] text-slate-500 font-bold uppercase mt-1">
            <span>20 kg</span>
            <span>70 kg</span>
            <span>120 kg</span>
          </div>
        </div>

        {/* DYNAMIC SAFETY GAUGE PREVIEW CARD */}
        <div className="glass-panel p-4 rounded-2xl border border-brand-500/20 bg-brand-950/5 relative overflow-hidden mt-2">
          {/* Decorative glowing gradient ring */}
          <div className="absolute right-0 top-0 w-36 h-36 bg-brand-500/10 rounded-full blur-2xl -z-10 translate-x-10 -translate-y-10" />
          
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-brand-400 uppercase tracking-wider">Calculated Posture Limit</p>
              <h3 className="text-3xl font-extrabold text-slate-100 flex items-baseline gap-1">
                {safeWeight} <span className="text-sm font-bold text-slate-400">kg</span>
              </h3>
              <p className="text-[10px] text-slate-500 leading-relaxed max-w-[200px]">
                Safe Backpack limit is dynamically set to <strong>10%</strong> of body weight.
              </p>
            </div>
            
            <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 glow-green">
              <ShieldCheck size={28} className="text-emerald-400" />
            </div>
          </div>
        </div>

        {/* Error message */}
        {error && (
          <p className="text-xs font-semibold text-red-400 text-center animate-wiggle bg-red-950/10 py-2.5 rounded-xl border border-red-900/30">
            {error}
          </p>
        )}

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 text-white font-semibold py-4 rounded-2xl shadow-xl shadow-brand-600/15 active:scale-[0.98] transition-all duration-150 flex items-center justify-center gap-2 mt-4"
        >
          <span>Save & Start Monitoring</span>
        </button>
      </form>

      {/* Posture advice footer */}
      <div className="p-4 bg-slate-900/40 border border-slate-800/60 rounded-2xl text-center">
        <p className="text-[10px] text-slate-500 leading-relaxed">
          The World Health Organization (WHO) and orthopedic societies advise that backpack loads exceed no more than 10-15% of a child's weight to prevent long-term lumbar spinal deformities.
        </p>
      </div>
    </div>
  );
};
