import React from 'react';
import { Home, LayoutGrid, ShoppingBag, User, Search } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export const BottomNav: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: LayoutGrid, label: 'Categories', path: '/categories' },
    { icon: ShoppingBag, label: 'Orders', path: '/orders' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] border-t border-slate-100 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl px-6 pb-8 pt-3 flex justify-between items-center z-40">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={item.label}
            to={item.path}
            className={cn(
              "relative flex flex-col items-center gap-1 transition-all duration-300",
              isActive ? "text-[#2bee6c]" : "text-slate-400"
            )}
          >
            {isActive && (
              <motion.div 
                layoutId="nav-active"
                className="absolute -top-3 w-12 h-1 bg-[#2bee6c] rounded-full"
              />
            )}
            <item.icon className={cn("w-6 h-6 transition-transform", isActive && "scale-110")} />
            <span className={cn("text-[9px] uppercase tracking-widest font-black", isActive ? "opacity-100" : "opacity-60")}>
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
};

