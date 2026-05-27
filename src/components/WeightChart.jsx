import React from 'react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ReferenceLine, 
  CartesianGrid 
} from 'recharts';

export const WeightChart = ({ data, safeLimit, isOverloaded }) => {
  // Fallback if data is empty
  const chartData = data && data.length > 0 ? data : [
    { time: '00:00:00', weight: 0.1 }
  ];

  // Custom tooltips matching the HSL glass theme
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const val = payload[0].value;
      const isOver = val > safeLimit;
      return (
        <div className="glass-panel p-2.5 rounded-xl border border-slate-700 shadow-xl text-xs">
          <p className="text-slate-400 font-semibold mb-0.5">{payload[0].payload.time}</p>
          <p className={`font-bold ${isOver ? 'text-red-400' : 'text-emerald-400'}`}>
            Weight: {val.toFixed(2)} kg
          </p>
          <p className="text-[10px] text-slate-500">
            {isOver ? 'Exceeds limit!' : 'Within safety limit'}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-56 select-none">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart 
          data={chartData} 
          margin={{ top: 10, right: 5, left: -25, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
              <stop 
                offset="5%" 
                stopColor={isOverloaded ? '#ef4444' : '#0ea5e9'} 
                stopOpacity={0.4} 
              />
              <stop 
                offset="95%" 
                stopColor={isOverloaded ? '#ef4444' : '#0ea5e9'} 
                stopOpacity={0.0} 
              />
            </linearGradient>
          </defs>
          
          <CartesianGrid 
            strokeDasharray="3 3" 
            stroke="#1e293b" 
            opacity={0.3} 
          />
          
          <XAxis 
            dataKey="time" 
            stroke="#64748b" 
            fontSize={9} 
            tickLine={false} 
            axisLine={false}
            dy={8}
          />
          
          <YAxis 
            stroke="#64748b" 
            fontSize={9} 
            tickLine={false} 
            axisLine={false} 
            domain={[0, Math.max(8, Number((safeLimit * 1.5).toFixed(0)))]}
            dx={-4}
          />
          
          <Tooltip content={<CustomTooltip />} />
          
          {/* Reference Line for the Safe Posture Limit */}
          {safeLimit > 0 && (
            <ReferenceLine 
              y={safeLimit} 
              stroke="#ef4444" 
              strokeDasharray="4 4"
              strokeWidth={1.5}
              label={{ 
                value: `Limit: ${safeLimit} kg`, 
                fill: '#f87171', 
                fontSize: 9,
                fontWeight: 'bold',
                position: 'insideBottomRight',
                dy: -6
              }} 
            />
          )}
          
          {/* The weight fill area */}
          <Area 
            type="monotone" 
            dataKey="weight" 
            stroke={isOverloaded ? '#ef4444' : '#0ea5e9'} 
            strokeWidth={2.5}
            fillOpacity={1} 
            fill="url(#colorWeight)" 
            animationDuration={600}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
