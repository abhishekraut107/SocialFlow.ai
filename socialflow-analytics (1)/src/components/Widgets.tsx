import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Activity, TrendingUp, AlertCircle, MessageCircle, AlertTriangle } from 'lucide-react';
import { ChartContainer } from './MainCharts';

export function AIRecommendationsFeed() {
  const recommendations = [
    { icon: TrendingUp, title: "Optimal Post Time", desc: "Posting at 6 PM on Thursdays increases engagement by 24%", type: "success" },
    { icon: AlertCircle, title: "Audience Shift", desc: "18-24 demographic is growing faster on TikTok than IG Reels", type: "info" },
    { icon: AlertTriangle, title: "Content Warning", desc: "Image posts are seeing a 12% decline in reach this week", type: "warning" },
  ];

  return (
    <div className="relative p-[1px] rounded-xl overflow-hidden shadow-sm h-full flex flex-col w-full">
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-400 via-purple-400 to-pink-400 opacity-80"></div>
      <div className="relative bg-white h-full rounded-xl p-4 flex flex-col pt-5">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-blue-400 to-purple-500 flex items-center justify-center text-white text-[8px] font-bold">AI</div>
          <h4 className="text-xs font-bold tracking-wider text-stone-800 uppercase">Bela AI Insights</h4>
        </div>

        <div className="flex flex-col gap-3 overflow-y-auto pr-2 flex-1">
          {recommendations.map((rec, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.1 + (idx * 0.1) }}
              className="group flex flex-col"
            >
              <div className="flex items-start gap-3">
                <div className={`p-1.5 rounded-lg shrink-0 mt-0.5 ${rec.type === 'success' ? 'bg-emerald-100 text-emerald-600' : rec.type === 'warning' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'}`}>
                  <rec.icon className="w-3.5 h-3.5" />
                </div>
                <div className="flex-1 space-y-1">
                  <h4 className="text-xs font-bold text-stone-800 tracking-tight flex items-center justify-between">
                    {rec.title}
                  </h4>
                  <p className="text-[11px] leading-relaxed text-stone-600 font-medium">{rec.desc}</p>
                </div>
              </div>
              {idx !== recommendations.length - 1 && <div className="h-[1px] w-full bg-stone-50 mt-3" />}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function RealTimeActivityFeed() {
  const activities = [
    { time: "Just now", user: "Sarah L.", action: "Shared your product video", platform: "LinkedIn" },
    { time: "2m ago", user: "Mike T.", action: "Commented on campaign post", platform: "Twitter" },
    { time: "5m ago", user: "Growth Bot", action: "Follower milestone reached: 10k", platform: "Instagram" },
    { time: "12m ago", user: "Alice M.", action: "Saved your tutorial reel", platform: "Instagram" },
  ];

  return (
    <ChartContainer title="Live Activity Feed" delay={1.2}>
      <div className="flex flex-col h-full relative">
        <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-stone-100 z-0"></div>
        {activities.map((act, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 + (idx * 0.1) }}
            className="flex items-start gap-4 mb-4 relative z-10"
          >
            <div className="w-6 h-6 rounded-full bg-white border-2 border-emerald-400 flex items-center justify-center shrink-0 mt-1 shadow-sm">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            </div>
            <div>
              <div className="text-sm font-medium text-stone-800">
                {act.user} <span className="font-normal text-stone-500">{act.action}</span>
              </div>
              <div className="text-xs text-stone-400 mt-0.5 flex gap-2">
                <span className="font-semibold text-emerald-500">{act.platform}</span>
                <span>•</span>
                <span>{act.time}</span>
              </div>
            </div>
          </motion.div>
        ))}
        <div className="mt-auto flex justify-center">
           <button className="text-xs font-semibold text-emerald-600 hover:text-emerald-800 bg-emerald-50 px-4 py-2 rounded-full transition-colors flex items-center gap-1">
             <Activity className="w-3 h-3" />
             View All Activity
           </button>
        </div>
      </div>
    </ChartContainer>
  );
}
