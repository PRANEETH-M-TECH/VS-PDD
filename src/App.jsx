import React from 'react';
import { useApp } from './context/AppContext';
import { LandingScreen } from './screens/LandingScreen';
import { ConnectionScreen } from './screens/ConnectionScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { UserSelectionScreen } from './screens/UserSelectionScreen';
import { DashboardScreen } from './screens/DashboardScreen';
import { EducationScreen } from './screens/EducationScreen';
import { Navigation } from './components/Navigation';

function App() {
  const { currentScreen } = useApp();

  // Screen router logic
  const renderScreen = () => {
    switch (currentScreen) {
      case 'LANDING':
        return <LandingScreen />;
      case 'CONNECTION':
        return <ConnectionScreen />;
      case 'PROFILE':
        return <ProfileScreen />;
      case 'USER_SELECTION':
        return <UserSelectionScreen />;
      case 'DASHBOARD':
        return <DashboardScreen />;
      case 'EDUCATION':
        return <EducationScreen />;
      default:
        return <LandingScreen />;
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center py-0 sm:py-6 overflow-x-hidden">
      {/* Background decoration elements for desktop viewports */}
      <div className="hidden sm:block absolute top-[10%] left-[5%] w-72 h-72 rounded-full bg-brand-500/5 blur-[120px] -z-20 pointer-events-none" />
      <div className="hidden sm:block absolute bottom-[10%] right-[5%] w-96 h-96 rounded-full bg-teal-500/5 blur-[150px] -z-20 pointer-events-none" />

      {/* Main Responsive Canvas Container */}
      <div className="w-full sm:max-w-md min-h-screen sm:min-h-[850px] sm:max-h-[900px] sm:rounded-[40px] sm:border sm:border-slate-800/80 bg-slate-950/85 backdrop-blur-2xl sm:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] overflow-y-auto relative flex flex-col transition-all duration-300">
        
        {/* Render Active Screen */}
        <main className="flex-grow w-full pb-6">
          {renderScreen()}
        </main>
        
        {/* Floating Mobile-style bottom navbar */}
        <Navigation />
      </div>
    </div>
  );
}

export default App;
