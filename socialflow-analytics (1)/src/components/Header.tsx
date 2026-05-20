import { Search, Bell, Calendar, ChevronDown, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

export function Header() {
  const [showCalendar, setShowCalendar] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [timeRange, setTimeRange] = useState('Last 30 Days');

  return (
    <header className="h-14 bg-white border-b border-stone-200 flex items-center justify-between px-6 shrink-0 z-40 sticky top-0">
      <div className="flex items-center gap-3 hidden lg:flex">
        <h1 className="font-bold text-lg tracking-tight">SocialFlow <span className="text-stone-400 font-medium">Analytics OS</span></h1>
        <div className="ml-4 px-3 py-1 bg-stone-100 rounded-full text-[10px] font-bold text-stone-500 uppercase tracking-widest hidden xl:block">Enterprise V2.4</div>
      </div>

      <div className="flex items-center gap-6 flex-1 lg:flex-none justify-end lg:justify-start relative">
        <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-lg text-xs font-semibold text-emerald-700 uppercase tracking-wider hidden md:flex">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
          Live Analytics: Connected
        </div>

        <div className="flex items-center gap-4 pl-6 shrink-0 relative">
          <button 
            onClick={() => {
              window.dispatchEvent(new CustomEvent('bela-speak', { detail: 'Exporting your report. It will be downloaded momentarily.' }));
            }}
            className="flex items-center gap-2 px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md text-xs font-medium transition-colors shadow-sm hidden sm:flex"
          >
            Export Report
          </button>
          <button 
            onClick={() => { setShowCalendar(!showCalendar); setShowNotifications(false); }}
            className="flex items-center gap-2 px-3 py-1 border border-stone-200 rounded-md text-xs font-medium text-stone-600 hover:bg-stone-50 transition-colors"
          >
            <Calendar className="w-3.5 h-3.5" />
            {timeRange}
            <ChevronDown className="w-3 h-3" />
          </button>

          <AnimatePresence>
            {showCalendar && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute top-10 right-10 bg-white border border-stone-200 shadow-lg rounded-lg py-2 w-48 z-50 text-sm"
              >
                {['Today', 'Last 7 Days', 'Last 30 Days', 'This Quarter', 'This Year'].map((range) => (
                  <button 
                    key={range}
                    onClick={() => { 
                      setTimeRange(range); 
                      setShowCalendar(false); 
                      window.dispatchEvent(new CustomEvent('bela-speak', { detail: `Filtering data for ${range}.` }));
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-stone-50 text-stone-700 font-medium transition-colors"
                  >
                    {range}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
          
          <button 
            onClick={() => { setShowNotifications(!showNotifications); setShowCalendar(false); }}
            className="relative p-1 text-stone-400 hover:text-stone-600 transition-colors"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-rose-500 rounded-full border border-white"></span>
          </button>

          <AnimatePresence>
            {showNotifications && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute top-10 right-0 bg-white border border-stone-200 shadow-xl rounded-lg py-2 w-72 z-50 overflow-hidden"
              >
                <div className="px-4 py-2 border-b border-stone-100 font-bold text-sm text-stone-800">Notifications</div>
                <div className="max-h-64 overflow-y-auto">
                  {[
                    { id: 1, title: 'Bela AI Prediction Updated', desc: 'Engagement predicted to surge 24.3%', time: '2m ago' },
                    { id: 2, title: 'Milestone Reached', desc: 'Crossed 1M total reach this week!', time: '1h ago' },
                    { id: 3, title: 'Weekly Report Ready', desc: 'Your scheduled export is available.', time: '5h ago' }
                  ].map((notif) => (
                    <div key={notif.id} className="px-4 py-3 hover:bg-stone-50 border-b border-stone-50 last:border-0 cursor-pointer">
                      <div className="text-xs font-bold text-stone-800">{notif.title}</div>
                      <div className="text-[10px] text-stone-500 mt-1">{notif.desc}</div>
                      <div className="text-[9px] text-emerald-500 mt-1 font-semibold">{notif.time}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
