import React from 'react';

export const PostureIllustration = ({ isOverloaded, currentWeight, safeLimit }) => {
  // Compute percentage above limit to scale visual indicators
  const ratio = safeLimit > 0 ? currentWeight / safeLimit : 1;
  const severity = Math.min(2, Math.max(0.5, ratio)); // scale factor from 0.5 to 2

  return (
    <div className="relative flex flex-col items-center justify-center p-4 w-full max-w-xs mx-auto aspect-square select-none">
      {/* Background radial glow */}
      <div 
        className={`absolute inset-0 rounded-full transition-all duration-700 blur-3xl opacity-20 -z-10 ${
          isOverloaded ? 'bg-red-600 scale-110 animate-pulse-slow' : 'bg-emerald-500 scale-95'
        }`}
      />

      <svg 
        viewBox="0 0 200 200" 
        className="w-full h-full max-h-56 filter drop-shadow-xl"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Gradients */}
          <linearGradient id="skinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="100%" stopColor="#eab308" />
          </linearGradient>

          <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0369a1" />
          </linearGradient>

          <linearGradient id="bagGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={isOverloaded ? '#ef4444' : '#0ea5e9'} />
            <stop offset="100%" stopColor={isOverloaded ? '#991b1b' : '#0369a1'} />
          </linearGradient>

          {/* Glowing Filters */}
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Dynamic Ground Line */}
        <line 
          x1="20" y1="180" x2="180" y2="180" 
          stroke="#334155" strokeWidth="3" strokeLinecap="round" 
        />

        {/* Walking Student Figure */}
        <g 
          className={`transition-all duration-700 origin-bottom ${
            isOverloaded ? 'translate-y-2 rotate-[4deg]' : ''
          }`}
          style={{ transformOrigin: '100px 180px' }}
        >
          {/* BACKPACK */}
          <g 
            className={`transition-all duration-500 origin-center ${
              isOverloaded ? 'animate-wiggle' : 'animate-float'
            }`}
          >
            {/* Main Backpack Body */}
            <rect 
              x="50" y="65" width="38" height="52" rx="10" 
              fill="url(#bagGrad)" 
              stroke={isOverloaded ? '#f87171' : '#38bdf8'} 
              strokeWidth="2"
            />
            {/* Outer Pocket */}
            <rect 
              x="42" y="78" width="10" height="32" rx="4" 
              fill="url(#bagGrad)" 
              opacity="0.85"
            />
            {/* Top Handle */}
            <path 
              d="M 60 65 Q 69 55 78 65" 
              fill="none" 
              stroke={isOverloaded ? '#f87171' : '#38bdf8'} 
              strokeWidth="2.5" 
            />
            
            {/* Heavy Load Wave Indicators (Pulsing Rings behind bag when overloaded) */}
            {isOverloaded && (
              <g className="opacity-60">
                <circle cx="69" cy="91" r="26" fill="none" stroke="#ef4444" strokeWidth="1.5" className="animate-ping" style={{ animationDuration: '2s' }} />
                <circle cx="69" cy="91" r="34" fill="none" stroke="#f87171" strokeWidth="1" className="animate-ping" style={{ animationDuration: '3s' }} />
              </g>
            )}
          </g>

          {/* HEAD */}
          <circle 
            cx="115" 
            cy={isOverloaded ? "44" : "40"} 
            r="13" 
            fill="url(#skinGrad)" 
            className="transition-all duration-700"
          />

          {/* SPINE & TORSO */}
          {/* Spine Path: changes curvature if heavy */}
          <path 
            d={isOverloaded 
              ? "M 115 57 Q 106 95 104 135" // Hunched back
              : "M 115 53 Q 110 90 108 135" // Proper straight spine
            }
            fill="none" 
            stroke={isOverloaded ? '#f87171' : '#0ea5e9'} 
            strokeWidth="8" 
            strokeLinecap="round"
            className="transition-all duration-700"
          />

          {/* GLOWING SPINE POSTURE HEATMAP (The safety gauge) */}
          <path 
            d={isOverloaded 
              ? "M 113 62 Q 107 95 104 130"
              : "M 113 58 Q 110 90 108 130"
            }
            fill="none" 
            stroke={isOverloaded ? '#ef4444' : '#10b981'} 
            strokeWidth="3.5" 
            strokeLinecap="round"
            filter="url(#glow)"
            className="transition-all duration-700"
          />

          {/* Vertebrae Nodes */}
          {[0.2, 0.45, 0.7, 0.95].map((t, idx) => {
            // Simple interpolation for node placement
            const cx = isOverloaded 
              ? 113 - 7 * t
              : 113 - 5 * t;
            const cy = isOverloaded
              ? 62 + (130 - 62) * t
              : 58 + (130 - 58) * t;

            return (
              <circle 
                key={idx}
                cx={cx} 
                cy={cy} 
                r={isOverloaded ? "3" : "2.5"} 
                fill="#ffffff"
                className="transition-all duration-700"
              />
            );
          })}

          {/* Back Discomfort Warning Waves (Rings around back) */}
          {isOverloaded && (
            <g stroke="#ef4444" strokeWidth="2.5" fill="none" strokeLinecap="round" className="animate-pulse">
              {/* Pain waves radiating from lumbar */}
              <path d="M 85 95 A 15 15 0 0 1 83 115" className="animate-pulse" />
              <path d="M 78 88 A 24 24 0 0 1 75 122" opacity="0.7" />
              <path d="M 71 81 A 33 33 0 0 1 67 129" opacity="0.4" />
            </g>
          )}

          {/* Shoulder Straps (holding backpack) */}
          <path 
            d={isOverloaded
              ? "M 92 68 Q 106 68 102 90" 
              : "M 92 65 Q 104 64 103 86"
            }
            fill="none" 
            stroke="#1e293b" 
            strokeWidth="4.5" 
            strokeLinecap="round"
            className="transition-all duration-700"
          />

          {/* LEGS & WALKING MOTION */}
          {/* Back Leg */}
          <path 
            d="M 108 135 L 94 158 L 86 179" 
            fill="none" 
            stroke="#1e293b" 
            strokeWidth="6" 
            strokeLinecap="round" 
            className={isOverloaded ? '' : 'animate-pulse'}
          />
          {/* Front Leg */}
          <path 
            d="M 108 135 L 118 156 L 126 179" 
            fill="none" 
            stroke="#0f172a" 
            strokeWidth="6.5" 
            strokeLinecap="round"
          />
        </g>

        {/* GRAVITY FORCE VECTORS (Overlayed force physics arrows) */}
        <g className="origin-center">
          {/* Heavy downward pull vector */}
          <path 
            d={isOverloaded 
              ? "M 69 135 L 69 165 M 64 157 L 69 165 L 74 157" 
              : "M 69 130 L 69 148 M 65 142 L 69 148 L 73 142"
            }
            fill="none" 
            stroke={isOverloaded ? '#f87171' : '#38bdf8'} 
            strokeWidth={isOverloaded ? "3" : "2"} 
            strokeLinecap="round"
            className={`transition-all duration-700 ${isOverloaded ? 'animate-bounce' : ''}`}
          />
          
          {/* Dynamic text badge inside illustration */}
          <g transform="translate(100, 18)">
            <rect 
              x="-48" y="-12" width="96" height="20" rx="6" 
              fill={isOverloaded ? '#7f1d1d' : '#022c22'} 
              stroke={isOverloaded ? '#f87171' : '#10b981'} 
              strokeWidth="1.5"
              className="transition-colors duration-700"
            />
            <text 
              x="0" y="2" 
              fill="#ffffff" 
              fontSize="9" 
              fontWeight="bold" 
              textAnchor="middle"
              className="font-sans tracking-wide"
            >
              {isOverloaded ? 'POSTURE STRAIN' : 'POSTURE ALIGNED'}
            </text>
          </g>
        </g>
      </svg>
      
      {/* Dynamic Weight Indicator Overlay */}
      <div className={`mt-2 text-xs font-semibold px-2.5 py-1 rounded-full border transition-all duration-300 ${
        isOverloaded 
          ? 'bg-red-500/10 text-red-400 border-red-500/30' 
          : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
      }`}>
        Current Load: <span className="font-bold">{currentWeight.toFixed(2)} kg</span> / Limit: {safeLimit.toFixed(1)} kg
      </div>
    </div>
  );
};
