import { motion } from 'motion/react';
import { 
  BarChart3, LayoutDashboard, Users, PieChart, 
  Settings, FolderKanban, Activity, LogOut, Sparkles
} from 'lucide-react';
import { UserContext } from './Auth';

export function Sidebar({ 
  activeMenu, 
  setActiveMenu,
  user,
  onLogout
}: { 
  activeMenu: string, 
  setActiveMenu: (m: string) => void,
  user: UserContext,
  onLogout: () => void
}) {
  const menus = [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'Analytics', icon: BarChart3 },
    { name: 'Audience', icon: Users },
    { name: 'Content', icon: FolderKanban },
    { name: 'Platform', icon: Activity },
  ];

  return (
    <div className="w-64 h-screen bg-stone-900 text-stone-300 flex flex-col fixed left-0 top-0 overflow-y-auto hidden md:flex border-r border-stone-800">
      <div className="p-6">
        <div className="flex items-center gap-2 text-white font-bold text-xl tracking-tight mb-8">
          <Sparkles className="w-6 h-6 text-emerald-400" />
          <span>SocialFlow<span className="text-emerald-400">.ai</span></span>
        </div>

        <div className="space-y-1">
          <div className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-4 mt-8 ml-3">Main Menu</div>
          {menus.map((menu, idx) => (
            <motion.button 
              key={menu.name}
              onClick={() => setActiveMenu(menu.name)}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: idx * 0.1 }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                activeMenu === menu.name 
                  ? 'bg-emerald-500/10 text-emerald-400 font-medium border border-emerald-500/20' 
                  : 'hover:bg-stone-800 hover:text-white'
              }`}
            >
              <menu.icon className="w-5 h-5" />
              {menu.name}
            </motion.button>
          ))}
        </div>

        <div className="mt-12 space-y-1">
          <div className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-4 ml-3">System</div>
          <button 
            onClick={() => setActiveMenu('Settings')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
              activeMenu === 'Settings' 
                  ? 'bg-emerald-500/10 text-emerald-400 font-medium border border-emerald-500/20' 
                  : 'hover:bg-stone-800 hover:text-white'
              }`}
          >
            <Settings className="w-5 h-5" />
            Settings
          </button>
        </div>
      </div>

      <div className="mt-auto p-4 m-4 bg-stone-800/50 rounded-xl border border-stone-700/50">
        <div className="flex gap-3 items-center mb-4">
          <img 
            src={user.dp} 
            alt="User" 
            className="w-10 h-10 rounded-full border-2 border-emerald-500/30 object-cover"
          />
          <div>
            <div className="text-sm text-white font-medium">{user.name}</div>
            <div className="text-xs text-stone-400">Pro Enterprise</div>
          </div>
        </div>
        <button onClick={onLogout} className="w-full flex items-center justify-center gap-2 text-xs py-2 bg-stone-800 hover:bg-stone-700 text-stone-300 rounded-lg transition-colors border border-stone-700">
          <LogOut className="w-3.5 h-3.5" />
          Sign Out
        </button>
      </div>
    </div>
  );
}
