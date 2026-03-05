import React from 'react';
import { QR_CODE_URL } from '../constants';

export const PaymentQR: React.FC = () => {
  return (
    <section className="bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm border border-[#2bee6c]/5 dark:border-[#2bee6c]/10 text-center">
      <h2 className="text-slate-900 dark:text-white text-xl font-bold leading-tight tracking-tight pb-2 text-left">Scan & Pay</h2>
      <p className="text-slate-500 dark:text-slate-400 text-xs text-left mb-4">Pay via Fonepay or any UPI app to "RadhaKrisha Kirana Pasal"</p>
      <div className="flex justify-center w-full">
        <div className="w-64 h-64 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-inner border border-[#2bee6c]/20">
          <img
            src={QR_CODE_URL}
            alt="Payment QR Code"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
      </div>
      <p className="mt-4 text-[#2bee6c] font-semibold text-sm">Merchant: RK Kirana</p>
    </section>
  );
};
