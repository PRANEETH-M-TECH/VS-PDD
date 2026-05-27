import React from 'react';
import { Users, PlusCircle, Trash2, ArrowRight, UserCheck, Shield } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const UserSelectionScreen = () => {
  const { profiles, activeProfileId, selectProfile, deleteProfile, navigateTo } = useApp();

  const handleSelect = (id) => {
    selectProfile(id);
  };

  return (
    <div className="flex flex-col min-h-screen px-6 py-12 max-w-md mx-auto justify-between page-enter page-enter-active">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-slate-100 tracking-tight flex items-center gap-2.5">
          <Users className="text-brand-400" /> Active Posture Profiles
        </h2>
        <p className="text-slate-400 text-xs mt-1.5 leading-relaxed">
          Select or manage the profile for active posture monitoring. Each profile computes custom back load parameters.
        </p>
      </div>

      {/* Profiles List */}
      <div className="w-full flex-grow my-8 space-y-4 max-h-[50vh] overflow-y-auto pr-1">
        {profiles.length === 0 ? (
          <div className="text-center py-12 glass-panel rounded-3xl p-6 border-dashed border-slate-800">
            <Users size={36} className="text-slate-600 mx-auto mb-3" />
            <p className="text-sm font-bold text-slate-300">No Profiles Found</p>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Create a student profile to calculate safe limits and begin hardware weight monitoring.
            </p>
          </div>
        ) : (
          profiles.map((profile) => {
            const isActive = profile.id === activeProfileId;
            return (
              <div 
                key={profile.id}
                onClick={() => handleSelect(profile.id)}
                className={`glass-panel p-5 rounded-2xl cursor-pointer border relative overflow-hidden transition-all duration-300 ${
                  isActive 
                    ? 'border-brand-500 bg-brand-950/10 shadow-lg shadow-brand-500/5 scale-[1.01]' 
                    : 'border-slate-800 hover:border-slate-700/80 hover:bg-slate-900/40'
                }`}
              >
                {/* Active user status badge */}
                {isActive && (
                  <span className="absolute right-4 top-4 flex items-center gap-1 bg-brand-500/20 text-brand-400 border border-brand-500/30 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    <UserCheck size={10} /> Active
                  </span>
                )}

                <div className="flex flex-col justify-between h-full">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-200">{profile.name}</h3>
                    <div className="flex items-center gap-4 mt-2">
                      <div>
                        <p className="text-[9px] text-slate-500 font-bold uppercase">Body Weight</p>
                        <p className="text-xs font-bold text-slate-300">{profile.weight} kg</p>
                      </div>
                      <div className="h-6 w-px bg-slate-800" />
                      <div>
                        <p className="text-[9px] text-slate-500 font-bold uppercase">Safe limit (10%)</p>
                        <p className="text-xs font-extrabold text-brand-400">{profile.safeWeightLimit} kg</p>
                      </div>
                      {profile.age && (
                        <>
                          <div className="h-6 w-px bg-slate-800" />
                          <div>
                            <p className="text-[9px] text-slate-500 font-bold uppercase">Age</p>
                            <p className="text-xs font-bold text-slate-300">{profile.age} years</p>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Actions footer */}
                  <div className="flex items-center justify-between mt-4 pt-3.5 border-t border-slate-900/60">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteProfile(profile.id);
                      }}
                      className="text-red-500/80 hover:text-red-400 transition-colors p-1.5 rounded-xl hover:bg-red-500/5"
                      title="Delete profile"
                    >
                      <Trash2 size={15} />
                    </button>
                    
                    <span className="flex items-center gap-1 text-[10px] font-extrabold text-brand-400 uppercase tracking-widest group">
                      Select <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Footer / Add New Profile Button */}
      <div className="w-full space-y-4">
        <button
          onClick={() => navigateTo('PROFILE')}
          className="w-full py-4 bg-slate-900 hover:bg-slate-850 text-slate-300 font-semibold rounded-2xl border border-slate-800/80 hover:border-slate-700/80 transition-all duration-150 flex items-center justify-center gap-2"
        >
          <PlusCircle size={18} className="text-brand-400" />
          <span>Add New Profile</span>
        </button>

        {profiles.length > 0 && (
          <button
            onClick={() => navigateTo('DASHBOARD')}
            className="w-full bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 text-white font-semibold py-4 rounded-2xl shadow-xl shadow-brand-600/10 active:scale-[0.98] transition-all duration-150 flex items-center justify-center gap-1.5"
          >
            <span>Proceed to Dashboard</span>
            <ArrowRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
};
