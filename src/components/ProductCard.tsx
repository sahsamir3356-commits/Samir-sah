import React from 'react';
import { Heart, Plus, Star, Clock } from 'lucide-react';
import { Product } from '../types';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="flex flex-col rounded-[24px] bg-white dark:bg-slate-900 p-3 shadow-sm border border-slate-100 dark:border-slate-800 group"
    >
      <div className="aspect-square w-full rounded-[20px] bg-slate-100 dark:bg-slate-800 mb-3 relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          <span className="px-2 py-0.5 bg-[#2bee6c] text-slate-900 text-[9px] font-black rounded-full uppercase tracking-wider">
            Fresh
          </span>
          {product.price < 500 && (
            <span className="px-2 py-0.5 bg-orange-500 text-white text-[9px] font-black rounded-full uppercase tracking-wider">
              Sale
            </span>
          )}
        </div>

        <button className="absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm text-slate-400 hover:text-red-500 shadow-sm transition-colors">
          <Heart className={cn("w-4 h-4", product.isFavorite && "fill-red-500 text-red-500")} />
        </button>

        {/* Delivery Time Overlay */}
        <div className="absolute bottom-2 left-2 right-2 flex items-center gap-1 px-2 py-1 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
          <Clock className="w-3 h-3 text-slate-400" />
          <span className="text-[9px] font-bold text-slate-600 dark:text-slate-300">15-20 mins</span>
        </div>
      </div>

      <div className="px-1 flex-1 flex flex-col">
        <div className="flex items-center gap-1 mb-1">
          <Star className="w-3 h-3 text-yellow-500 fill-current" />
          <span className="text-[10px] font-black dark:text-white">4.8</span>
        </div>
        
        <h4 className="font-black text-slate-900 dark:text-white text-sm line-clamp-1 leading-tight">{product.name}</h4>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">{product.unit}</p>
        
        <div className="flex items-center justify-between mt-3">
          <div className="flex flex-col">
            <span className="text-xs text-slate-400 line-through font-bold">Rs. {Math.round(product.price * 1.2)}</span>
            <span className="text-base font-black text-slate-900 dark:text-white leading-none">Rs. {product.price}</span>
          </div>
          <button
            onClick={() => onAddToCart(product)}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 dark:bg-[#2bee6c] text-white dark:text-slate-900 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-slate-900/10 dark:shadow-[#2bee6c]/20"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

