import React, { useState, useEffect } from 'react';
import { Header } from '../components/Header';
import { SearchBar } from '../components/SearchBar';
import { CategoryFilters } from '../components/CategoryFilters';
import { PromoBanner } from '../components/PromoBanner';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../constants';
import { Product } from '../types';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, LogIn, Flame, Sparkles, ArrowRight } from 'lucide-react';
import { collection, onSnapshot, query, limit } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'motion/react';

export const HomeScreen: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [cart, setCart] = useState<Product[]>([]);
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const { user, login, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const q = query(collection(db, 'products'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        const productsData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        } as Product));
        setProducts(productsData);
        // Randomly pick some for featured
        setFeaturedProducts(productsData.slice(0, 4));
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'products');
    });

    return () => unsubscribe();
  }, []);

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory);

  const addToCart = (product: Product) => {
    if (!user) {
      login();
      return;
    }
    setCart([...cart, product]);
  };

  if (authLoading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[#f6f8f6] dark:bg-slate-950">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#2bee6c]"></div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto bg-[#f6f8f6] dark:bg-slate-950 pb-32">
      <div className="px-4">
        <Header cartCount={cart.length} />
        
        {!user && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-5 bg-gradient-to-r from-[#2bee6c]/20 to-emerald-500/10 rounded-[24px] border border-[#2bee6c]/20 flex items-center justify-between"
          >
            <div>
              <h3 className="font-black text-slate-900 dark:text-white">Welcome to RK Kirana!</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Login for a personalized experience</p>
            </div>
            <button
              onClick={login}
              className="flex items-center gap-2 bg-slate-900 dark:bg-[#2bee6c] text-white dark:text-slate-900 px-5 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider shadow-lg"
            >
              <LogIn className="w-4 h-4" />
              Login
            </button>
          </motion.div>
        )}

        <SearchBar />
        <CategoryFilters selectedId={selectedCategory} onSelect={setSelectedCategory} />
        
        <PromoBanner />

        {/* Featured Section */}
        {selectedCategory === 'all' && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                  <Flame className="w-4 h-4 text-orange-500" />
                </div>
                <h2 className="text-lg font-black tracking-tight dark:text-white">Hot Deals</h2>
              </div>
              <button className="text-xs font-black text-[#2bee6c] uppercase tracking-widest flex items-center gap-1">
                View All <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="hide-scrollbar flex gap-4 overflow-x-auto pb-2">
              {featuredProducts.map((product) => (
                <div key={product.id} className="min-w-[160px]">
                  <ProductCard product={product} onAddToCart={addToCart} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Main Grid Section */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <Sparkles className="w-4 h-4 text-blue-500" />
            </div>
            <h2 className="text-lg font-black tracking-tight dark:text-white">
              {selectedCategory === 'all' ? 'Daily Fresh' : selectedCategory}
            </h2>
          </div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            {filteredProducts.length} Items
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
              >
                <ProductCard product={product} onAddToCart={addToCart} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Floating Checkout Bar */}
      <AnimatePresence>
        {cart.length > 0 && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 w-full max-w-[430px] px-4 z-30"
          >
            <button
              onClick={() => navigate('/checkout', { state: { cart } })}
              className="w-full bg-slate-900 dark:bg-[#2bee6c] text-white dark:text-slate-900 font-black py-4 rounded-[24px] shadow-2xl flex items-center justify-between px-6 group overflow-hidden relative"
            >
              <div className="flex flex-col items-start relative z-10">
                <span className="text-[10px] uppercase tracking-widest opacity-70">Total Order</span>
                <span className="text-lg">Rs. {cart.reduce((acc, i) => acc + i.price, 0)}</span>
              </div>
              <div className="flex items-center gap-2 relative z-10">
                <span className="text-sm uppercase tracking-widest">Checkout</span>
                <div className="bg-white/20 dark:bg-black/10 p-2 rounded-xl group-hover:translate-x-1 transition-transform">
                  <ShoppingBag className="w-5 h-5" />
                </div>
              </div>
              {/* Animated Background Accent */}
              <motion.div 
                animate={{ x: [0, 100, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent w-full h-full"
              />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

