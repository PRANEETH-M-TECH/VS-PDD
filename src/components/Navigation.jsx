import React from 'react';
import { LayoutDashboard, Users, BookOpen, LogOut } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Navigation = () => {
  const { currentScreen, navigateTo, disconnectDevice, deviceConfig } = useApp();

  // Navigation is only visible once the device is connected
  if (!deviceConfig.isConnected) return null;

  // We don't show navigation on the Landing, Connection, or initial Profile setup screens
  if (['LANDING', 'CONNECTION', 'PROFILE'].includes(currentScreen)) return null;

  const tabs = [
    { id: 'DASHBOARD', label: 'Monitor', icon: LayoutDashboard },
    { id: 'USER_SELECTION', label: 'Profiles', icon: Users },
    { id: 'EDUCATION', label: 'Safety Tips', icon: BookOpen },
  ];

  return (
    <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <nav className="flex items-center justify-between w-full max-w-md px-6 py-3.5 bg-slate-900/80 border border-slate-800/90 shadow-2xl rounded-full backdrop-blur-xl pointer-events-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentScreen === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => navigateTo(tab.id)}
              className={`flex flex-col items-center gap-1.5 transition-all duration-300 relative py-1 px-4 rounded-full ${
                isActive 
                  ? 'text-brand-400 scale-105' 
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {isActive && (
                <span className="absolute inset-0 bg-brand-500/10 rounded-full border border-brand-500/20 -z-10 animate-pulse-slow" />
              )}
              <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-bold tracking-wide uppercase">
                {tab.label}
              </span>
            </button>
          );
        })}

        {/* Disconnect / LogOut button */}
        <button
          onClick={disconnectDevice}
          className="flex flex-col items-center gap-1.5 py-1 px-4 text-red-500 hover:text-red-400 transition-colors"
          title="Disconnect Device"
        >
          <LogOut size={20} strokeWidth={2} />
          <span className="text-[10px] font-bold tracking-wide uppercase">
            Exit
          </span>
        </button>
      </nav>
    </div>
  );
};
