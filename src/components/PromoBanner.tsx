import React from 'react';
import { Leaf, Sparkles, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export const PromoBanner: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="mb-8 rounded-[32px] bg-slate-900 dark:bg-[#2bee6c] p-6 text-white dark:text-slate-900 relative overflow-hidden shadow-2xl shadow-slate-900/20 dark:shadow-[#2bee6c]/20"
    >
      <div className="relative z-10 flex flex-col gap-1">
        <div className="flex items-center gap-2 mb-1">
          <div className="p-1 bg-white/20 dark:bg-black/10 rounded-md">
            <Zap className="w-3 h-3 text-[#2bee6c] dark:text-slate-900" />
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-70">Flash Sale</span>
        </div>
        <h3 className="text-2xl font-black leading-tight">20% Off <br />Fresh Veggies</h3>
        <p className="text-xs font-bold opacity-60 mt-1">Use code: <span className="text-[#2bee6c] dark:text-slate-900">FRESH20</span></p>
        
        <button className="mt-4 w-fit rounded-xl bg-[#2bee6c] dark:bg-slate-900 px-6 py-2.5 text-[10px] font-black text-slate-900 dark:text-white uppercase tracking-widest shadow-lg active:scale-95 transition-transform">
          Claim Now
        </button>
      </div>

      {/* Decorative Elements */}
      <div className="absolute right-[-10%] top-[-10%] opacity-10 rotate-12">
        <Leaf className="w-48 h-48" />
      </div>
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute right-10 bottom-10"
      >
        <Sparkles className="w-12 h-12 text-[#2bee6c] dark:text-slate-900" />
      </motion.div>

      {/* Background Gradient Glow */}
      <div className="absolute -left-20 -bottom-20 w-40 h-40 bg-[#2bee6c] blur-[80px] opacity-20" />
    </motion.div>
  );
};

