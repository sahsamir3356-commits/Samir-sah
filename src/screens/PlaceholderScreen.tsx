import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { 
  LogOut, Moon, Sun, Settings, ShieldCheck, 
  ShoppingBag, Heart, MapPin, CreditCard, 
  HelpCircle, ChevronRight, Bell, User as UserIcon 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';

export const PlaceholderScreen: React.FC<{ title: string }> = ({ title }) => {
  const { user, logout } = useAuth();
  const { isDarkMode, toggleDarkMode } = useTheme();
  const navigate = useNavigate();

  const isAdmin = user?.email === 'sahsamir3356@gmail.com';

  if (title !== 'Profile') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-4 bg-[#f6f8f6] dark:bg-slate-950">
        <div className="text-center w-full max-w-xs">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{title}</h2>
          <p className="text-slate-500 mt-2">This screen is coming soon!</p>
          <button 
            onClick={() => navigate('/')}
            className="mt-6 px-6 py-2 bg-[#2bee6c] text-slate-900 font-bold rounded-xl"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  const menuSections = [
    {
      title: 'My Account',
      items: [
        { icon: ShoppingBag, label: 'My Orders', path: '/orders', color: 'text-blue-500' },
        { icon: Heart, label: 'Wishlist', path: '/wishlist', color: 'text-red-500' },
        { icon: MapPin, label: 'Addresses', path: '/addresses', color: 'text-emerald-500' },
        { icon: CreditCard, label: 'Payment Methods', path: '/payments', color: 'text-purple-500' },
      ]
    },
    {
      title: 'Settings & Support',
      items: [
        { icon: Bell, label: 'Notifications', path: '/notifications', color: 'text-orange-500' },
        { icon: HelpCircle, label: 'Help Center', path: '/help', color: 'text-blue-400' },
        { icon: Settings, label: 'Account Settings', path: '/settings', color: 'text-slate-400' },
      ]
    }
  ];

  return (
    <div className="flex-1 flex flex-col bg-[#f6f8f6] dark:bg-slate-950 overflow-y-auto pb-24">
      {/* Header Profile Section */}
      <div className="bg-white dark:bg-slate-900 p-6 pt-12 rounded-b-[32px] shadow-sm border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-4">
          <div className="relative">
            <img 
              src={user?.photoURL || 'https://picsum.photos/seed/user/200/200'} 
              alt={user?.displayName || 'User'} 
              className="w-20 h-20 rounded-full border-4 border-[#2bee6c]/20"
            />
            <div className="absolute bottom-0 right-0 bg-[#2bee6c] p-1.5 rounded-full border-2 border-white dark:border-slate-900">
              <UserIcon className="w-3 h-3 text-slate-900" />
            </div>
          </div>
          <div className="flex-1">
            <h3 className="font-black text-xl dark:text-white">{user?.displayName || 'Guest User'}</h3>
            <p className="text-sm text-slate-500">{user?.email || 'Sign in to sync data'}</p>
            {isAdmin && (
              <span className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 bg-[#2bee6c]/10 text-[#2bee6c] text-[10px] font-black rounded-full uppercase tracking-wider">
                <ShieldCheck className="w-3 h-3" /> Admin
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6 mt-2">
        {/* Quick Stats/Actions */}
        <div className="grid grid-cols-4 gap-2">
          {[
            { label: 'To Pay', count: 0 },
            { label: 'To Ship', count: 0 },
            { label: 'To Receive', count: 0 },
            { label: 'To Review', count: 0 },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center p-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
              <span className="text-lg font-black text-[#2bee6c]">{stat.count}</span>
              <span className="text-[9px] font-bold text-slate-400 uppercase text-center">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Menu Sections */}
        {menuSections.map((section, idx) => (
          <div key={idx} className="space-y-2">
            <h4 className="px-2 text-[11px] font-black text-slate-400 uppercase tracking-widest">{section.title}</h4>
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 overflow-hidden">
              {section.items.map((item, i) => (
                <button 
                  key={i}
                  onClick={() => navigate(item.path)}
                  className={`w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors ${i !== section.items.length - 1 ? 'border-b border-slate-50 dark:border-slate-800' : ''}`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg bg-slate-50 dark:bg-slate-800 ${item.color}`}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-sm dark:text-white">{item.label}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-300" />
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* Preferences Section */}
        <div className="space-y-2">
          <h4 className="px-2 text-[11px] font-black text-slate-400 uppercase tracking-widest">Preferences</h4>
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 overflow-hidden">
            <button 
              onClick={toggleDarkMode}
              className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-400">
                  {isDarkMode ? <Sun className="w-5 h-5 text-yellow-500" /> : <Moon className="w-5 h-5" />}
                </div>
                <span className="font-bold text-sm dark:text-white">{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
              </div>
              <div className={`w-10 h-5 rounded-full relative transition-colors ${isDarkMode ? 'bg-[#2bee6c]' : 'bg-slate-200'}`}>
                <motion.div 
                  animate={{ x: isDarkMode ? 20 : 2 }}
                  className="absolute top-1 w-3 h-3 bg-white rounded-full shadow-sm"
                />
              </div>
            </button>

            {isAdmin && (
              <button 
                onClick={() => navigate('/admin')}
                className="w-full flex items-center justify-between p-4 border-t border-slate-50 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#2bee6c]/10 text-[#2bee6c]">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-sm dark:text-white">Admin Dashboard</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-300" />
              </button>
            )}
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 bg-red-50 dark:bg-red-900/10 text-red-600 py-4 rounded-2xl font-black text-sm hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors mt-4"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>

        <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest pb-8">
          RadhaKrisha Kirana Pasal v2.0.0
        </p>
      </div>
    </div>
  );
};

