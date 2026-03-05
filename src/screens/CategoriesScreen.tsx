import React, { useEffect, useState } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { 
  ShoppingBag, Leaf, Coffee, Cookie, 
  Milk, Apple, Beef, LayoutGrid, ChevronRight 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';

const CATEGORY_ICONS: Record<string, any> = {
  'vegetables': Leaf,
  'fruits': Apple,
  'dairy': Milk,
  'snacks': Cookie,
  'beverages': Coffee,
  'meat': Beef,
};

export const CategoriesScreen: React.FC = () => {
  const [categories, setCategories] = useState<{id: string, name: string}[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'categories'), (snap) => {
      const cats = snap.docs.map(d => ({ id: d.id, name: d.data().name }));
      setCategories(cats);
    });
    return unsubscribe;
  }, []);

  return (
    <div className="flex-1 flex flex-col bg-[#f6f8f6] dark:bg-slate-950 overflow-y-auto pb-24">
      <div className="p-6 pt-12">
        <h1 className="text-3xl font-black dark:text-white">Categories</h1>
        <p className="text-slate-500 mt-1">Explore our fresh collections</p>
      </div>

      <div className="px-4 grid grid-cols-2 gap-4">
        {categories.map((category, idx) => {
          const Icon = CATEGORY_ICONS[category.id.toLowerCase()] || ShoppingBag;
          return (
            <motion.button
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => navigate('/', { state: { category: category.id } })}
              className="flex flex-col items-center gap-4 p-6 bg-white dark:bg-slate-900 rounded-[32px] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl hover:shadow-[#2bee6c]/10 transition-all group"
            >
              <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl group-hover:bg-[#2bee6c]/10 group-hover:text-[#2bee6c] transition-colors">
                <Icon className="w-10 h-10" />
              </div>
              <div className="text-center">
                <span className="text-sm font-black dark:text-white block">{category.name}</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Shop Now</span>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Featured Collections */}
      <div className="p-6 mt-4">
        <h2 className="text-lg font-black dark:text-white mb-4">Featured Collections</h2>
        <div className="space-y-4">
          {[
            { name: 'Organic Farm', items: '120+ Items', color: 'bg-emerald-500' },
            { name: 'Breakfast Essentials', items: '45+ Items', color: 'bg-orange-500' },
          ].map((feat, i) => (
            <div key={i} className="relative h-32 rounded-[32px] overflow-hidden group cursor-pointer">
              <div className={`absolute inset-0 ${feat.color} opacity-10 group-hover:opacity-20 transition-opacity`} />
              <div className="absolute inset-0 p-6 flex flex-col justify-center">
                <h3 className="text-xl font-black dark:text-white">{feat.name}</h3>
                <p className="text-sm font-bold text-slate-500">{feat.items}</p>
              </div>
              <div className="absolute right-6 top-1/2 -translate-y-1/2 p-3 bg-white dark:bg-slate-900 rounded-2xl shadow-lg">
                <ChevronRight className="w-5 h-5 dark:text-white" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
