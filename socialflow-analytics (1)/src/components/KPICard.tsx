import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { cn } from '../utils';

interface KPICardProps {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  color: string;
  delay?: number;
}

const generateMiniData = () => {
  return Array.from({ length: 10 }, () => ({
    value: Math.random() * 100,
  }));
};

export const KPICard: React.FC<KPICardProps> = ({ title, value, change, trend, color, delay = 0 }) => {
  const data = generateMiniData();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="bg-white p-4 rounded-xl shadow-sm border border-stone-100 flex flex-col justify-between gap-3 group relative overflow-hidden cursor-pointer"
    >
      <div className="flex justify-between items-start">
        <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">{title}</span>
        <div 
          className={cn(
            "flex items-center gap-1 text-[10px] font-bold font-mono",
            trend === 'up' ? "text-emerald-500" : "text-rose-500"
          )}
        >
          {trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {change}
        </div>
      </div>
      
      <div className="flex items-end justify-between">
        <div className="text-xl font-bold tracking-tight text-stone-900 transition-all duration-300">
          {value}
        </div>
        
        <div className="w-20 h-10 transition-opacity duration-300 group-hover:opacity-0">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke={color} 
                strokeWidth={2} 
                dot={false}
                isAnimationActive={true}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      {/* On hover extra info overlay */}
      <div className="absolute inset-0 bg-stone-900/95 text-white p-4 rounded-xl opacity-0 transition-all duration-300 transtone-y-4 group-hover:opacity-100 group-hover:transtone-y-0 flex flex-col justify-center items-center text-center backdrop-blur-sm pointer-events-none">
        <span className="text-xs font-bold uppercase tracking-wider text-stone-300 mb-1">{title} Insights</span>
        <span className="text-sm font-medium">Currently trending {trend} at {change}.</span>
        <span className="text-xs text-stone-400 mt-2">Analysis points to recent strategic shifts driving this {trend === 'up' ? 'growth' : 'decline'}.</span>
      </div>
    </motion.div>
  );
}
