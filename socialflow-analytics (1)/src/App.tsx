import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { KPICard } from './components/KPICard';
import { BelaAssistant } from './components/BelaAssistant';
import { kpis } from './data';
import { 
  EngagementTrendChart, PlatformBarChart, 
  ContentPieChart, ReachImpressionsChart, 
  FollowerGrowthChart, AIPredictionChart 
} from './components/MainCharts';
import {
  HeatmapWidget, TopPostsWidget, 
  EngagementFunnelChart, RadarWidget
} from './components/SecondaryCharts';
import { AIRecommendationsFeed, RealTimeActivityFeed } from './components/Widgets';
import { DataUpload } from './components/DataUpload';
import { Auth, UserContext } from './components/Auth';
import { PlatformView } from './components/PlatformView';
import { SettingsView } from './components/SettingsView';
import { Sparkles, BarChart3 } from 'lucide-react';
import { motion } from 'motion/react';
import React, { useState } from 'react';

export default function App() {
  const [activeMenu, setActiveMenu] = useState('Dashboard');
  const [user, setUser] = useState<UserContext | null>(null);
  const [hasData, setHasData] = useState(false);

  if (!user) {
    return <Auth onLogin={setUser} />;
  }

  return (
    <div className="h-screen bg-stone-50 flex font-sans text-stone-900 overflow-hidden">
      <Sidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} user={user} onLogout={() => { setUser(null); setHasData(false); }} />
      
      <div className="flex-1 md:ml-64 flex flex-col min-w-0 overflow-y-auto">
        <Header />
        
        <main className="p-4 md:p-6 flex-1 bg-stone-50">
          <div className="max-w-[1600px] mx-auto">
            {/* Always show data upload at the very top */}
            {!hasData && (
              <DataUpload onUpload={() => setHasData(true)} />
            )}

            {!hasData ? (
               <div className="text-center py-32 flex flex-col items-center">
                 <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-stone-100 mb-6 border border-stone-200">
                   <BarChart3 className="w-10 h-10 text-stone-400" />
                 </div>
                 <h3 className="text-xl font-bold text-stone-800 tracking-tight">Awaiting Dataset Upload</h3>
                 <p className="text-sm text-stone-500 mt-3 max-w-md mx-auto">
                    Please upload your social media analytics CSV file using the module above to unlock deep insights and AI predictions.
                 </p>
               </div>
            ) : (
            <>
              {activeMenu === 'Dashboard' && (
                <div className="mb-6 mt-4">
                  <div className="flex items-center gap-3 mb-4">
                    <Sparkles className="w-4 h-4 text-emerald-500" />
                  <h2 className="text-lg font-bold tracking-tight text-stone-900">
                    Executive Overview
                  </h2>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                  {kpis.map((kpi, idx) => (
                    <KPICard 
                      key={idx}
                      title={kpi.title}
                      value={kpi.value}
                      change={kpi.change}
                      trend={kpi.trend as 'up' | 'down'}
                      color={kpi.color}
                      delay={idx * 0.05}
                    />
                  ))}
                </div>
              </div>
              )}

            <div className="mb-8 space-y-4 md:space-y-4">
              {activeMenu !== 'Settings' && activeMenu !== 'Platform' && (
                <div className="flex items-center gap-3 mb-4 pt-4 border-t border-stone-200">
                  <h2 className="text-lg font-bold tracking-tight text-stone-900">
                    {activeMenu === 'Dashboard' ? 'Deep Analytics & AI Insights' : `${activeMenu} Insights`}
                  </h2>
                </div>
              )}

              {activeMenu === 'Settings' ? (
                <SettingsView user={user} onUpdateUser={setUser} />
              ) : activeMenu === 'Platform' ? (
                <PlatformView />
              ) : activeMenu === 'Audience' ? (
                <>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <FollowerGrowthChart />
                    <ReachImpressionsChart />
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    <EngagementTrendChart />
                  </div>
                </>
              ) : activeMenu === 'Content' ? (
                <>
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <ContentPieChart />
                    <TopPostsWidget />
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
                    <HeatmapWidget />
                    <EngagementFunnelChart />
                  </div>
                </>
              ) : activeMenu === 'Analytics' ? (
                 <>
                   <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <EngagementTrendChart />
                    <PlatformBarChart />
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <AIPredictionChart />
                    <RadarWidget />
                    <AIRecommendationsFeed />
                  </div>
                 </>
              ) : (
                <>
                  {/* Default / Dashboard View */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <EngagementTrendChart />
                    <PlatformBarChart />
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <FollowerGrowthChart />
                    <ReachImpressionsChart />
                  </div>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <ContentPieChart />
                    <div className="grid grid-cols-1 gap-4 col-span-1 lg:col-span-2 sm:grid-cols-2">
                      <HeatmapWidget />
                      <EngagementFunnelChart />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <AIPredictionChart />
                    <TopPostsWidget />
                  </div>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                     <RadarWidget />
                     <AIRecommendationsFeed />
                     <RealTimeActivityFeed />
                  </div>
                </>
              )}
            </div>
            </>
            )}
          </div>
        </main>
      </div>

      <BelaAssistant setActiveMenu={setActiveMenu} userName={user.name} />
    </div>
  );
}
