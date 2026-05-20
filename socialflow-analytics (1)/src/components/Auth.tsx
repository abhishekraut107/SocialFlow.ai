import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Mail, Lock, User, Image as ImageIcon } from 'lucide-react';

export interface UserContext {
  name: string;
  dp: string;
  email: string;
}

export function Auth({ onLogin }: { onLogin: (user: UserContext) => void }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [dp, setDp] = useState('https://api.dicebear.com/7.x/notionists/svg?seed=Felix&backgroundColor=e2e8f0');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    // Only request name, remove the requirement for email
    onLogin({ name: name, dp, email: 'user@example.com' });
  };

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col justify-center items-center p-4 font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 max-w-md w-full"
      >
        <div className="flex items-center gap-2 text-stone-900 font-bold text-2xl tracking-tight mb-8 justify-center">
          <Sparkles className="w-8 h-8 text-emerald-500" />
          <span>SocialFlow<span className="text-emerald-500">.ai</span></span>
        </div>

        <h2 className="text-xl font-bold text-stone-800 mb-6 text-center tracking-tight">
          What should we call you?
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-rose-50 text-rose-600 p-3 rounded-lg text-sm font-medium border border-rose-200">
              {error}
            </div>
          )}
          
          <div>
            <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -transtone-y-1/2 w-4 h-4 text-stone-400" />
              <input type="text" required value={name} onChange={e => setName(e.target.value)} className="w-full pl-10 pr-4 py-2 bg-stone-50 border border-stone-200 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all placeholder:text-stone-400" placeholder="John Doe" />
            </div>
          </div>

          <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 rounded-lg transition-colors mt-2 text-sm shadow-sm">
            Enter Dashboard
          </button>
        </form>
      </motion.div>
    </div>
  );
}
