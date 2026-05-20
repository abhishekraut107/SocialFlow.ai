import { motion } from 'motion/react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip,
  FunnelChart, Funnel, LabelList, BarChart, Bar, XAxis, YAxis, CartesianGrid, Cell
} from 'recharts';
import { ChartContainer } from './MainCharts';
import { topPostsData, engagementFunnelData } from '../data';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-4 rounded-lg shadow-xl border border-stone-100 mix-blend-normal z-50">
        <p className="font-semibold text-stone-800 mb-2">{label || payload[0]?.name}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2 text-sm">
             <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color || entry.fill || entry.payload?.fill }} />
            <span className="text-stone-600 capitalize">{entry.name || entry.dataKey}:</span>
            <span className="font-bold text-stone-900">{entry.value.toLocaleString()}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

// Heatmap alternative using a grid for visual representation
export function HeatmapWidget() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const hours = ['6a', '9a', '12p', '3p', '6p', '9p'];
  
  const getIntensityColor = () => {
    const intensities = [
      'bg-emerald-50', 'bg-emerald-100', 'bg-emerald-200', 'bg-emerald-300', 
      'bg-emerald-400', 'bg-emerald-500', 'bg-emerald-600', 'bg-emerald-700'
    ];
    return intensities[Math.floor(Math.random() * intensities.length)];
  };

  return (
    <ChartContainer title="Best Posting Times" delay={0.7}>
      <div className="flex flex-col h-full w-full">
        <div className="flex w-full ml-8 mb-2">
          {hours.map(h => (
            <div key={h} className="flex-1 text-center text-xs text-stone-500">{h}</div>
          ))}
        </div>
        <div className="flex-1 flex flex-col gap-1 w-full relative">
          {days.map((day, i) => (
            <div key={day} className="flex-1 flex items-center gap-2">
              <div className="w-8 text-xs text-stone-500 shrink-0">{day}</div>
              <div className="flex-1 flex gap-1 h-full">
                {hours.map((_, j) => (
                  <motion.div 
                    key={j} 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 + (i * 0.05) + (j * 0.05) }}
                    className={`flex-1 rounded-sm cursor-pointer hover:ring-2 ring-emerald-400 transition-all ${getIntensityColor()}`}
                    title={`Intensity for ${day} at ${_}`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </ChartContainer>
  );
}

export function TopPostsWidget() {
  return (
    <ChartContainer title="Top Performing Posts" delay={0.8} className="col-span-1 lg:col-span-2">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart layout="vertical" data={topPostsData} margin={{ top: 10, right: 30, left: 20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
          <XAxis type="number" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
          <YAxis type="category" dataKey="title" axisLine={false} tickLine={false} width={150} tick={{fill: '#475569', fontSize: 12}} />
          <Tooltip content={<CustomTooltip />} cursor={{fill: '#f8fafc'}} />
          <Bar dataKey="engagement" fill="#4285f4" radius={[0, 4, 4, 0]}>
            {topPostsData.map((entry, index) => (
               <Cell key={`cell-${index}`} fill={index === 0 ? '#4285f4' : index === 1 ? '#9b72cb' : '#94a3b8'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}

export function EngagementFunnelChart() {
  return (
    <ChartContainer title="Engagement Funnel" delay={0.9}>
      <ResponsiveContainer width="100%" height="100%">
        <FunnelChart>
          <Tooltip content={<CustomTooltip />} />
          <Funnel
            dataKey="value"
            data={engagementFunnelData}
            isAnimationActive
          >
            <LabelList position="right" fill="#64748b" stroke="none" dataKey="name" />
          </Funnel>
        </FunnelChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}

const radarData = [
  { subject: 'Engagement', A: 120, A2: 80, fullMark: 150 },
  { subject: 'Reach', A: 98, A2: 60, fullMark: 150 },
  { subject: 'Impressions', A: 86, A2: 86, fullMark: 150 },
  { subject: 'Saves', A: 99, A2: 45, fullMark: 150 },
  { subject: 'Shares', A: 85, A2: 65, fullMark: 150 },
  { subject: 'Comments', A: 65, A2: 85, fullMark: 150 },
];

export function RadarWidget() {
  return (
    <ChartContainer title="Platform Radar Breakdown" delay={1.0}>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
          <PolarGrid stroke="#f1f5f9" />
          <PolarAngleAxis dataKey="subject" tick={{fill: '#64748b', fontSize: 11}} />
          <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Radar name="Instagram" dataKey="A" stroke="#dd2a7b" fill="#dd2a7b" fillOpacity={0.6} />
          <Radar name="Twitter" dataKey="A2" stroke="#1da1f2" fill="#1da1f2" fillOpacity={0.6} />
        </RadarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
