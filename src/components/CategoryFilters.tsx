import React, { useEffect, useState } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { motion } from 'motion/react';
import { 
  ShoppingBag, Leaf, Coffee, Cookie, 
  Milk, Apple, Beef, LayoutGrid 
} from 'lucide-react';

interface CategoryFiltersProps {
  selectedId: string;
  onSelect: (id: string) => void;
}

const CATEGORY_ICONS: Record<string, any> = {
  'all': LayoutGrid,
  'vegetables': Leaf,
  'fruits': Apple,
  'dairy': Milk,
  'snacks': Cookie,
  'beverages': Coffee,
  'meat': Beef,
};

export const CategoryFilters: React.FC<CategoryFiltersProps> = ({ selectedId, onSelect }) => {
  const [categories, setCategories] = useState<{id: string, name: string}[]>([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'categories'), (snap) => {
      const cats = snap.docs.map(d => ({ id: d.id, name: d.data().name }));
      setCategories([{ id: 'all', name: 'All' }, ...cats]);
    });
    return unsubscribe;
  }, []);

  return (
    <div className="hide-scrollbar mb-8 flex gap-4 overflow-x-auto pb-4 pt-2">
      {categories.map((category) => {
        const Icon = CATEGORY_ICONS[category.id.toLowerCase()] || ShoppingBag;
        const isActive = selectedId === category.id;
        
        return (
          <button
            key={category.id}
            onClick={() => onSelect(category.id)}
            className="flex flex-col items-center gap-2 group"
          >
            <div className={`relative flex size-16 items-center justify-center rounded-[20px] transition-all duration-300 ${
              isActive 
                ? 'bg-[#2bee6c] text-slate-900 shadow-xl shadow-[#2bee6c]/30 scale-110' 
                : 'bg-white dark:bg-slate-900 text-slate-400 dark:text-slate-500 border border-slate-100 dark:border-slate-800 group-hover:border-[#2bee6c]/30'
            }`}>
              <Icon className={`w-7 h-7 ${isActive ? 'animate-pulse' : ''}`} />
              {isActive && (
                <motion.div 
                  layoutId="cat-glow"
                  className="absolute inset-0 bg-[#2bee6c] blur-xl opacity-20 rounded-full"
                />
              )}
            </div>
            <span className={`text-[10px] font-black uppercase tracking-widest transition-colors ${
              isActive ? 'text-slate-900 dark:text-white' : 'text-slate-400'
            }`}>
              {category.name}
            </span>
          </button>
        );
      })}
    </div>
  );
};

