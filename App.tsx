import React, { useState, useEffect } from 'react';
import { DesignDoc } from './views/DesignDoc';
import { UnityDev } from './views/UnityDev';
import { BackendDev } from './views/BackendDev';
import { ProductPitch } from './views/ProductPitch';
import { PlayablePrototype } from './views/PlayablePrototype';
import { BookIcon, CubeIcon, ServerIcon, BriefcaseIcon, PlayIcon } from './components/Icons';

enum Tab {
  DESIGN = 'DESIGN',
  UNITY = 'UNITY',
  BACKEND = 'BACKEND',
  PRODUCT = 'PRODUCT',
  PLAYABLE = 'PLAYABLE'
}

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.DESIGN);

  // Setup Interaction Listeners for Dynamic Background
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Update CSS variables for mouse position
      requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
        document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
      });
    };

    const handleScroll = () => {
      // Update CSS variable for scroll position
      requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--scroll-y', `${window.scrollY}px`);
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case Tab.DESIGN: return <DesignDoc />;
      case Tab.UNITY: return <UnityDev />;
      case Tab.BACKEND: return <BackendDev />;
      case Tab.PRODUCT: return <ProductPitch />;
      case Tab.PLAYABLE: return <PlayablePrototype />;
      default: return <DesignDoc />;
    }
  };

  const NavButton = ({ tab, icon, label }: { tab: Tab, icon: React.ReactNode, label: string }) => {
    const isActive = activeTab === tab;
    return (
      <button
        onClick={() => setActiveTab(tab)}
        className={`relative flex items-center space-x-2 px-6 py-4 transition-all duration-300 group overflow-hidden outline-none focus:ring-2 focus:ring-chrono-accent/50 rounded-t-lg
          ${isActive 
            ? 'text-chrono-accent' 
            : 'text-chrono-400 hover:text-chrono-100 hover:bg-white/5'
          }`}
      >
        {/* Active Indicator Line */}
        {isActive && (
          <span className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-chrono-accent to-transparent shadow-[0_0_10px_#ffd700]" />
        )}
        
        {/* Icon Animation */}
        <div className={`transition-transform duration-300 ${isActive ? 'scale-110 drop-shadow-[0_0_5px_rgba(255,215,0,0.5)]' : 'group-hover:scale-110 group-hover:-rotate-3'}`}>
          {icon}
        </div>
        
        <span className={`font-medium tracking-wide transition-all duration-300 ${isActive ? 'translate-x-1' : ''}`}>
          {label}
        </span>
        
        {/* Subtle Background Glow for Active */}
        {isActive && (
           <span className="absolute inset-0 bg-gradient-to-t from-chrono-accent/10 to-transparent opacity-50 rounded-t-lg pointer-events-none" />
        )}
      </button>
    );
  };

  return (
    <div className="min-h-screen text-gray-100 font-sans selection:bg-chrono-accent selection:text-chrono-950 relative overflow-x-hidden">
      
      {/* --- Dynamic Background Layers --- */}
      <div className="bg-noise"></div>
      <div className="ambient-light">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>

      {/* Sticky Navigation Bar */}
      <nav className="sticky top-0 z-50 glass-panel-heavy shadow-2xl transition-all duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo Area */}
            <div className="flex items-center group cursor-default">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-chrono-accent to-purple-600 rounded-full opacity-25 group-hover:opacity-75 blur transition duration-1000 group-hover:duration-200"></div>
                <div className="relative flex items-center justify-center w-10 h-10 bg-chrono-900 rounded-lg border border-chrono-700 shadow-xl">
                  <span className="text-xl">⏳</span>
                </div>
              </div>
              <div className="ml-4 flex flex-col">
                <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-chrono-100 via-white to-chrono-300">
                  CHRONO CARDS
                </span>
                <span className="text-[10px] tracking-[0.2em] font-bold text-chrono-accent uppercase opacity-80">
                  Development Portal
                </span>
              </div>
            </div>
          </div>
          
          {/* Tabs */}
          <div className="flex space-x-1 overflow-x-auto no-scrollbar border-b border-white/5">
            <NavButton tab={Tab.DESIGN} icon={<BookIcon />} label="Game Design" />
            <NavButton tab={Tab.UNITY} icon={<CubeIcon />} label="Unity Architecture" />
            <NavButton tab={Tab.BACKEND} icon={<ServerIcon />} label="Backend Infra" />
            <NavButton tab={Tab.PRODUCT} icon={<BriefcaseIcon />} label="Product Strategy" />
            <NavButton tab={Tab.PLAYABLE} icon={<PlayIcon />} label="Play Prototype" />
          </div>
        </div>
      </nav>

      {/* Main Content Area with Animated Transition */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 min-h-[calc(100vh-80px)] relative z-10">
        <div key={activeTab} className="animate-fade-in">
          {renderContent()}
        </div>
      </main>

      {/* Footer */}
      <footer className="glass-panel mt-12 py-12 border-t border-chrono-800 relative z-10">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-chrono-400 text-sm font-medium">
            &copy; 2024 Chrono Cards Development Team. <span className="text-chrono-600 mx-2">|</span> Internal Confidential
          </p>
          <div className="mt-4 flex justify-center space-x-6 opacity-50">
             <div className="h-1 w-1 bg-chrono-500 rounded-full animate-pulse"></div>
             <div className="h-1 w-1 bg-chrono-500 rounded-full animate-pulse delay-75"></div>
             <div className="h-1 w-1 bg-chrono-500 rounded-full animate-pulse delay-150"></div>
          </div>
          <p className="mt-4 text-xs text-chrono-600">
            Powered by React 19 • Firebase • Unity Engine
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
