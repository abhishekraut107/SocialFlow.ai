import React from 'react';
import { motion } from 'motion/react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, Legend, ComposedChart
} from 'recharts';
import { 
  engagementTrendData, 
  platformPerformanceData, 
  contentTypeData, 
  reachVsImpressionsData,
  followersGrowthData,
  aiPredictionData
} from '../data';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-4 rounded-lg shadow-xl border border-stone-100 mix-blend-normal z-50">
        <p className="font-semibold text-stone-800 mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2 text-sm">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color || entry.fill }} />
            <span className="text-stone-600 capitalize">{entry.name}:</span>
            <span className="font-bold text-stone-900">{entry.value.toLocaleString()}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export function ChartContainer({ title, children, delay = 0, className = "" }: { title: string, children: React.ReactNode, delay?: number, className?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className={`bg-white rounded-xl shadow-sm border border-stone-100 flex flex-col relative overflow-hidden ${className}`}
    >
      <div className="p-4 border-b border-stone-50 flex justify-between">
        <h3 className="font-bold text-sm tracking-wider">{title}</h3>
      </div>
      <div className="flex-1 p-4 flex items-center justify-center relative min-h-[250px]">
        {children}
      </div>
    </motion.div>
  );
}

export function EngagementTrendChart() {
  return (
    <ChartContainer title="Engagement Trend Timeline" delay={0.1} className="col-span-1 lg:col-span-2">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={engagementTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorIg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#dd2a7b" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#dd2a7b" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorTw" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#1da1f2" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#1da1f2" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
          <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="instagram" stroke="#dd2a7b" fillOpacity={1} fill="url(#colorIg)" />
          <Area type="monotone" dataKey="twitter" stroke="#1da1f2" fillOpacity={1} fill="url(#colorTw)" />
        </AreaChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}

export function PlatformBarChart() {
  return (
    <ChartContainer title="Platform Performance Multiplier" delay={0.2}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={platformPerformanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
          <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
          <Tooltip content={<CustomTooltip />} cursor={{fill: '#f8fafc'}} />
          <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
          <Bar dataKey="likes" fill="#4285f4" radius={[4, 4, 0, 0]} />
          <Bar dataKey="comments" fill="#9b72cb" radius={[4, 4, 0, 0]} />
          <Bar dataKey="shares" fill="#10a37f" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}

export function ContentPieChart() {
  return (
    <ChartContainer title="Content Distribution" delay={0.3} className="min-h-[350px]">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart margin={{ top: 20, right: 20, left: 20, bottom: 20 }}>
          <Pie
            data={contentTypeData}
            cx="50%"
            cy="45%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={3}
            dataKey="value"
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            labelLine={true}
          >
            {contentTypeData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}

export function ReachImpressionsChart() {
  return (
    <ChartContainer title="Reach vs Impressions" delay={0.4} className="col-span-1 lg:col-span-2">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={reachVsImpressionsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
          <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
          <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
          <Tooltip content={<CustomTooltip />} />
          <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
          <Bar yAxisId="left" dataKey="impressions" fill="#e2e8f0" radius={[4, 4, 0, 0]} />
          <Line yAxisId="right" type="monotone" dataKey="reach" stroke="#6366f1" strokeWidth={3} dot={{r: 4}} activeDot={{r: 6}} />
        </ComposedChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}

export function FollowerGrowthChart() {
  return (
    <ChartContainer title="Follower Growth Area" delay={0.5}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={followersGrowthData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorFollow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
          <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="followers" stroke="#10b981" fillOpacity={1} fill="url(#colorFollow)" />
        </AreaChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}

export function AIPredictionChart() {
  return (
    <ChartContainer title="AI Performance Forecast" delay={0.6}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={aiPredictionData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
          <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
          <Tooltip content={<CustomTooltip />} />
          <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
          <Line type="monotone" dataKey="actual" stroke="#334155" strokeWidth={3} dot={{r: 4}} />
          <Line type="monotone" dataKey="predicted" stroke="#f43f5e" strokeDasharray="5 5" strokeWidth={3} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
