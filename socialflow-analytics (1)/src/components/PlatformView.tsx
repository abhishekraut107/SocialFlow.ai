import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChartContainer } from './MainCharts';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
  BarChart, Bar, LineChart, Line
} from 'recharts';

const generatePlatformData = () => Array.from({ length: 30 }, (_, i) => ({
  day: `Day ${i + 1}`,
  likes: Math.floor(Math.random() * 5000) + 1000,
  shares: Math.floor(Math.random() * 2000) + 200,
  comments: Math.floor(Math.random() * 1500) + 100,
  followers: Math.floor(Math.random() * 500) + 50,
}));

const platformDataMap = {
  Twitter: generatePlatformData(),
  LinkedIn: generatePlatformData(),
  Facebook: generatePlatformData(),
  Instagram: generatePlatformData(),
};

export function PlatformView() {
  const [activePlatform, setActivePlatform] = useState<'Twitter' | 'LinkedIn' | 'Facebook' | 'Instagram'>('Twitter');
  const data = platformDataMap[activePlatform];

  const platforms = ['Twitter', 'LinkedIn', 'Facebook', 'Instagram'] as const;

  return (
    <div className="space-y-6">
      <div className="flex gap-2 overflow-x-auto pb-2">
        {platforms.map(p => (
          <button
            key={p}
            onClick={() => setActivePlatform(p)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
              activePlatform === p ? 'bg-emerald-600 text-white shadow-sm' : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-50'
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartContainer title={`${activePlatform} Likes & Comments Trend`} delay={0.1}>
          <div className="h-64 w-full">
            <ResponsiveContainer>
              <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorLikes" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} minTickGap={30} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Area type="monotone" dataKey="likes" stroke="#4f46e5" fillOpacity={1} fill="url(#colorLikes)" />
                <Area type="monotone" dataKey="comments" stroke="#ec4899" fill="transparent" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartContainer>

        <ChartContainer title={`${activePlatform} Shares Activity`} delay={0.2}>
          <div className="h-64 w-full">
            <ResponsiveContainer>
              <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} minTickGap={30} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
                <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="shares" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartContainer>

        <ChartContainer title={`${activePlatform} Follower Growth`} delay={0.3} className="lg:col-span-2">
          <div className="h-72 w-full">
            <ResponsiveContainer>
              <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} minTickGap={30} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Line type="monotone" dataKey="followers" stroke="#10b981" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartContainer>
      </div>
    </div>
  );
}
