import React, { useState } from 'react';
import { Wifi, Key, Link2, AlertCircle, CheckCircle, ToggleLeft, ToggleRight, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ConnectionScreen = () => {
  const { connectDevice, isLoading, apiError, navigateTo } = useApp();
  const [channelId, setChannelId] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [connectionSuccess, setConnectionSuccess] = useState(false);
  const [showError, setShowError] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setShowError(false);
    setConnectionSuccess(false);

    if (!isDemoMode && (!channelId || !apiKey)) {
      setShowError(true);
      return;
    }

    const success = await connectDevice(channelId, apiKey, isDemoMode);
    
    if (success) {
      setConnectionSuccess(true);
    } else {
      setShowError(true);
    }
  };

  return (
    <div className="flex flex-col min-h-screen px-6 py-12 max-w-md mx-auto justify-between page-enter page-enter-active">
      {/* Header */}
      <div>
        <button 
          onClick={() => navigateTo('LANDING')}
          className="flex items-center gap-1 text-slate-500 hover:text-slate-300 transition-colors text-xs font-bold uppercase mb-8"
        >
          <ArrowLeft size={14} /> Back
        </button>

        <h2 className="text-2xl font-extrabold text-slate-100 tracking-tight">
          Connect Your Device
        </h2>
        <p className="text-slate-400 text-xs mt-1.5 leading-relaxed">
          IntelliBag interfaces with ThingSpeak hardware sensors to fetch real-time backpack load weights.
        </p>
      </div>

      {/* Connection Form */}
      <form onSubmit={handleSubmit} className="w-full space-y-5 my-6">
        
        {/* Toggle Mode Card */}
        <div 
          onClick={() => setIsDemoMode(!isDemoMode)}
          className={`glass-panel p-4 rounded-2xl cursor-pointer border transition-all duration-300 select-none ${
            isDemoMode 
              ? 'border-brand-500/50 bg-brand-500/5' 
              : 'border-slate-800 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-xl transition-colors ${isDemoMode ? 'bg-brand-500/20 text-brand-400' : 'bg-slate-800 text-slate-400'}`}>
                <Wifi size={18} className={isDemoMode ? 'animate-pulse' : ''} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-200">Demo / Simulation Mode</p>
                <p className="text-[10px] text-slate-500 font-semibold">Enable to test with simulated hardware sensors</p>
              </div>
            </div>
            <div>
              {isDemoMode ? (
                <ToggleRight size={28} className="text-brand-400" />
              ) : (
                <ToggleLeft size={28} className="text-slate-600" />
              )}
            </div>
          </div>
        </div>

        {/* Regular Inputs (Disabled in demo mode) */}
        {!isDemoMode ? (
          <div className="space-y-4 page-enter page-enter-active">
            {/* Channel ID Input */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">
                ThingSpeak Channel ID
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-4 text-slate-500">
                  <Link2 size={16} />
                </span>
                <input
                  type="text"
                  placeholder="e.g. 2481023"
                  value={channelId}
                  onChange={(e) => setChannelId(e.target.value.replace(/\D/g, ''))}
                  className="w-full glass-input pl-11"
                />
              </div>
            </div>

            {/* Read API Key Input */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">
                Read API Key
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-4 text-slate-500">
                  <Key size={16} />
                </span>
                <input
                  type="password"
                  placeholder="e.g. 8M5UXX8R11XXYYZZ"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  className="w-full glass-input pl-11 font-mono tracking-widest text-xs"
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="p-4 bg-brand-950/20 border border-brand-900/30 rounded-2xl text-center space-y-1.5 animate-pulse-slow">
            <p className="text-xs font-bold text-brand-400 uppercase tracking-wider">Device Simulator Selected</p>
            <p className="text-[10px] text-slate-400 leading-relaxed px-4">
              Real-time telemetry and posture safety features will run in high-fidelity simulator mode. You can adjust weights via dashboard sliders.
            </p>
          </div>
        )}

        {/* Error Message Panel */}
        {showError && (
          <div className="p-3.5 bg-red-950/20 border border-red-900/40 text-red-400 rounded-2xl flex items-start gap-3 animate-wiggle">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <div className="text-xs">
              <p className="font-bold">Unable to Connect Device</p>
              <p className="text-slate-400 mt-0.5 leading-relaxed">
                {apiError || 'Please provide both Channel ID and Read API Key.'}
              </p>
            </div>
          </div>
        )}

        {/* Success Message Panel */}
        {connectionSuccess && (
          <div className="p-3.5 bg-emerald-950/20 border border-emerald-900/40 text-emerald-400 rounded-2xl flex items-center gap-3">
            <CheckCircle size={18} className="shrink-0" />
            <p className="text-xs font-bold">Device Connected Successfully! Redirecting...</p>
          </div>
        )}

        {/* Action Button */}
        <button
          type="submit"
          disabled={isLoading || connectionSuccess}
          className={`w-full py-4 rounded-2xl text-white font-semibold transition-all duration-150 flex items-center justify-center gap-2 mt-4 shadow-xl ${
            connectionSuccess
              ? 'bg-emerald-600 shadow-emerald-600/10'
              : isLoading
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 shadow-brand-600/10 active:scale-[0.98]'
          }`}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-slate-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Verifying Connection...</span>
            </>
          ) : connectionSuccess ? (
            <span>Connected!</span>
          ) : (
            <span>Connect Device</span>
          )}
        </button>
      </form>

      {/* Connection Tips Footer */}
      <div className="glass-panel p-4 rounded-2xl mt-4">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 bg-brand-400 rounded-full animate-ping" /> Connection Guidelines
        </p>
        <ul className="list-disc pl-4 text-[10px] text-slate-500 space-y-1">
          <li>Ensure your IntelliBag hardware is powered ON and sending data.</li>
          <li>Find the Channel ID in your ThingSpeak channel overview page.</li>
          <li>Find the Read API Key in the "API Keys" tab of your channel.</li>
        </ul>
      </div>
    </div>
  );
};
