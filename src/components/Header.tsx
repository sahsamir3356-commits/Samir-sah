import React from 'react';
import { ShoppingCart, Store, MapPin, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface HeaderProps {
  cartCount: number;
}

export const Header: React.FC<HeaderProps> = ({ cartCount }) => {
  const { user } = useAuth();
  
  return (
    <header className="sticky top-0 z-20 bg-[#f6f8f6]/80 dark:bg-slate-950/80 backdrop-blur-xl">
      <div className="flex items-center p-4 pb-2 justify-between gap-4">
        {/* Location Selector */}
        <div className="flex-1 flex items-center gap-2 overflow-hidden">
          <div className="p-2 bg-[#2bee6c]/10 rounded-xl">
            <MapPin className="w-5 h-5 text-[#2bee6c]" />
          </div>
          <div className="flex flex-col overflow-hidden">
            <div className="flex items-center gap-1">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Deliver to</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </div>
            <span className="text-sm font-black text-slate-900 dark:text-white truncate">Home • Kathmandu, Nepal</span>
          </div>
        </div>

        {/* User/Cart Actions */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <button className="p-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 text-slate-900 dark:text-white shadow-sm active:scale-95 transition-transform">
              <ShoppingCart className="w-5 h-5" />
            </button>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#2bee6c] text-[10px] font-black text-slate-900 border-2 border-[#f6f8f6] dark:border-slate-950">
                {cartCount}
              </span>
            )}
          </div>
          <button className="p-1 rounded-full border-2 border-white dark:border-slate-900 shadow-sm active:scale-95 transition-transform">
            <img 
              src={user?.photoURL || 'https://picsum.photos/seed/user/100/100'} 
              alt="" 
              className="w-9 h-9 rounded-full object-cover"
            />
          </button>
        </div>
      </div>
    </header>
  );
};

