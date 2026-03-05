import React from 'react';

interface CheckoutSummaryProps {
  subtotal: number;
  deliveryFee: number;
}

export const CheckoutSummary: React.FC<CheckoutSummaryProps> = ({ subtotal, deliveryFee }) => {
  const total = subtotal + deliveryFee;

  return (
    <section className="bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm border border-[#2bee6c]/5 dark:border-[#2bee6c]/10">
      <h2 className="text-slate-900 dark:text-white text-xl font-bold leading-tight tracking-tight pb-3">Order Summary</h2>
      <div className="space-y-2">
        <div className="flex justify-between gap-x-6 py-1">
          <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal">Subtotal</p>
          <p className="text-slate-900 dark:text-white text-sm font-medium leading-normal text-right">NPR {subtotal.toLocaleString()}</p>
        </div>
        <div className="flex justify-between gap-x-6 py-1">
          <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal">Delivery Fee</p>
          <p className="text-slate-900 dark:text-white text-sm font-medium leading-normal text-right">NPR {deliveryFee.toLocaleString()}</p>
        </div>
        <div className="h-px bg-[#2bee6c]/10 my-2"></div>
        <div className="flex justify-between gap-x-6 py-1">
          <p className="text-slate-900 dark:text-white text-base font-bold leading-normal">Total Amount</p>
          <p className="text-[#2bee6c] text-base font-bold leading-normal text-right">NPR {total.toLocaleString()}</p>
        </div>
      </div>
    </section>
  );
};
