import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

export const PaymentStatusScreen: React.FC<{ type: 'success' | 'failure' }> = ({ type }) => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, you'd verify the payment with the backend here
    // using the data in searchParams (e.g., encoded data from eSewa)
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, [searchParams]);

  if (loading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 bg-white dark:bg-slate-950">
        <Loader2 className="w-12 h-12 text-[#2bee6c] animate-spin mb-4" />
        <p className="text-slate-500 font-bold">Verifying Payment...</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 bg-white dark:bg-slate-950">
      <motion.div 
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-center max-w-xs"
      >
        {type === 'success' ? (
          <>
            <div className="w-24 h-24 bg-[#2bee6c]/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-12 h-12 text-[#2bee6c]" />
            </div>
            <h2 className="text-2xl font-black dark:text-white">Payment Successful!</h2>
            <p className="text-slate-500 mt-2">Your order has been confirmed and is being prepared.</p>
          </>
        ) : (
          <>
            <div className="w-24 h-24 bg-red-50 dark:bg-red-900/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <XCircle className="w-12 h-12 text-red-500" />
            </div>
            <h2 className="text-2xl font-black dark:text-white">Payment Failed</h2>
            <p className="text-slate-500 mt-2">Something went wrong with your transaction. Please try again.</p>
          </>
        )}

        <div className="mt-8 space-y-3">
          <button 
            onClick={() => navigate(type === 'success' ? '/orders' : '/checkout')}
            className="w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black rounded-2xl uppercase tracking-widest text-xs"
          >
            {type === 'success' ? 'View My Orders' : 'Try Again'}
          </button>
          <button 
            onClick={() => navigate('/')}
            className="w-full py-4 bg-transparent text-slate-500 font-bold rounded-2xl"
          >
            Back to Home
          </button>
        </div>
      </motion.div>
    </div>
  );
};
