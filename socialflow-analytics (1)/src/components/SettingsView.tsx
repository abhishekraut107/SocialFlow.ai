import React, { useState } from 'react';
import { motion } from 'motion/react';
import { UserContext } from './Auth';

export function SettingsView({ user, onUpdateUser }: { user: UserContext, onUpdateUser: (u: UserContext) => void }) {
  const [name, setName] = useState(user.name);
  const [dp, setDp] = useState(user.dp);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({ ...user, name, dp });
    window.dispatchEvent(new CustomEvent('bela-speak', { detail: 'Your settings have been updated successfully.' }));
  };

  return (
    <div className="max-w-2xl mx-auto py-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl shadow-sm border border-stone-100 p-6 sm:p-8"
      >
        <h2 className="text-xl font-bold tracking-tight text-stone-800 mb-6">Profile Settings</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex items-center gap-6">
            <div className="shrink-0 relative group">
              <img src={dp} alt="Profile" className="w-24 h-24 rounded-full object-cover border-4 border-emerald-50 shadow-sm" />
            </div>
            <div className="flex-1">
              <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Profile Picture URL</label>
              <input 
                type="text" 
                value={dp} 
                onChange={(e) => setDp(e.target.value)}
                className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all placeholder:text-stone-400"
              />
              <p className="text-xs text-stone-400 mt-2">Provide a valid image URL for your avatar.</p>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Full Name</label>
            <input 
              type="text" 
              value={name} 
              required
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all placeholder:text-stone-400"
            />
          </div>

          <div className="pt-4 border-t border-stone-100 flex justify-end">
            <button 
              type="submit" 
              className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-semibold transition-colors shadow-sm"
            >
              Save Changes
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
