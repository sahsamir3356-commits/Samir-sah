import React from 'react';
import { Search, Mic } from 'lucide-react';

export const SearchBar: React.FC = () => {
  return (
    <div className="py-4">
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="w-5 h-5 text-slate-400 group-focus-within:text-[#2bee6c] transition-colors" />
        </div>
        <input
          type="text"
          className="block w-full pl-12 pr-12 py-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[20px] text-sm font-bold placeholder:text-slate-400 dark:text-white focus:ring-4 focus:ring-[#2bee6c]/10 focus:border-[#2bee6c] transition-all shadow-sm"
          placeholder="Search for groceries, snacks..."
        />
        <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
          <button className="p-1.5 bg-slate-50 dark:bg-slate-800 rounded-lg text-slate-400">
            <Mic className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

